import { isPreviewLanguage } from '../content/runnerConfig.js'

const MAX_CODE_LENGTH = 100_000

export const pyodideWorker = `
self.onmessage = async ({ data }) => {
  const output = []
  let outputLength = 0
  const maxOutputLength = 100000
  const appendOutput = (line) => {
    const text = String(line)
    const remaining = maxOutputLength - outputLength
    if (remaining <= 0) return
    const chunk = text.slice(0, remaining)
    output.push(chunk)
    outputLength += chunk.length
    if (chunk.length < text.length) {
      output.push('[Output truncated at 100,000 characters.]')
      outputLength = maxOutputLength
    }
  }
  try {
    importScripts('https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js')
    const pyodide = await loadPyodide()
    await pyodide.loadPackagesFromImports(data.code)
    const inputLines = data.stdin.split(/\\r?\\n/)
    pyodide.setStdout({ batched: appendOutput })
    pyodide.setStderr({ batched: appendOutput })
    pyodide.setStdin({ stdin: () => inputLines.length ? inputLines.shift() : null })
    await pyodide.runPythonAsync(data.code)
    const image = pyodide.runPython(\`
import base64
import io
import sys

image = ""
if "matplotlib.pyplot" in sys.modules:
    import matplotlib.pyplot as plt
    figure_numbers = plt.get_fignums()
    if figure_numbers:
        image_buffer = io.BytesIO()
        plt.figure(figure_numbers[-1]).savefig(image_buffer, format="png", bbox_inches="tight")
        image = "data:image/png;base64," + base64.b64encode(image_buffer.getvalue()).decode("ascii")
image
\`)
    const safeImage = image || ''
    if (safeImage.length > 2000000) appendOutput('Chart image omitted because it exceeds the 2 MB display limit.')
    self.postMessage({ output: output.join('\\n'), image: safeImage.length <= 2000000 ? safeImage : '' })
  } catch (error) {
    self.postMessage({ output: output.join('\\n'), error: String(error) })
  }
}
`

export const sqlWorker = `
self.onmessage = async ({ data }) => {
  try {
    const base = 'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/'
    importScripts(base + 'sql-wasm.js')
    const SQL = await initSqlJs({ locateFile: (file) => base + file })
    const db = new SQL.Database()
    const results = db.exec(data.code)
    let output = ''
    let truncated = false
    const maxOutputLength = 100000
    const appendLine = (line) => {
      const prefix = output ? '\\n' : ''
      const remaining = maxOutputLength - output.length - prefix.length
      if (remaining <= 0) {
        truncated = true
        return
      }
      output += prefix + line.slice(0, remaining)
      if (line.length > remaining) truncated = true
    }

    if (results.length) {
      for (const result of results) {
        appendLine(result.columns.join(' | '))
        appendLine(result.columns.map(() => '---').join(' | '))
        for (const row of result.values.slice(0, 1000)) {
          appendLine(row.map((value) => String(value ?? 'NULL')).join(' | '))
          if (truncated) break
        }
        if (result.values.length > 1000) truncated = true
        if (truncated) break
      }
    } else {
      output = 'Query executed successfully (no result set).'
    }
    if (truncated) output += '\\n[Output truncated at 100,000 characters or 1,000 rows.]'
    self.postMessage({ output })
    db.close()
  } catch (error) {
    self.postMessage({ output: '', error: String(error) })
  }
}
`

export function workerFor(language) {
  return language === 'python' ? pyodideWorker : sqlWorker
}

export function runWorker(source, message, timeoutMs = 20000) {
  if (typeof message?.code === 'string' && message.code.length > MAX_CODE_LENGTH) {
    return Promise.reject(new Error('Code is too long to run. Limit your program to 100,000 characters.'))
  }

  return new Promise((resolve, reject) => {
    let blobUrl = null
    let worker = null
    let timeout = null
    let settled = false
    const finish = (fn, value) => {
      if (settled) return
      settled = true
      if (timeout !== null) window.clearTimeout(timeout)
      worker?.terminate()
      if (blobUrl) URL.revokeObjectURL(blobUrl)
      fn(value)
    }

    try {
      blobUrl = URL.createObjectURL(new Blob([source], { type: 'text/javascript' }))
      worker = new Worker(blobUrl)
      timeout = window.setTimeout(
        () => finish(reject, new Error('Execution timed out. Check your code for an endless loop and try again.')),
        timeoutMs,
      )
      worker.onmessage = ({ data }) => finish(resolve, data)
      worker.onerror = (event) =>
        finish(reject, new Error(event.message || 'The code runner could not start. Check your connection and try again.'))
      worker.postMessage(message)
    } catch (error) {
      finish(reject, error)
    }
  })
}

export function outputsMatch(actual, expected) {
  const normalise = (text) =>
    text.replace(/\r\n/g, '\n').split('\n').map((line) => line.trimEnd()).join('\n').trimEnd()
  return normalise(actual) === normalise(expected)
}

export function buildPreviewSource(language, code, cssCode) {
  if (!isPreviewLanguage(language)) return code

  const policy = '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; img-src data: blob:; style-src \'unsafe-inline\';">'
  const addPreviewPolicy = (source) => {
    if (/<head\b[^>]*>/i.test(source)) {
      return source.replace(/<head\b[^>]*>/i, (tag) => `${tag}${policy}`)
    }
    if (/<html\b[^>]*>/i.test(source)) {
      return source.replace(/<html\b[^>]*>/i, (tag) => `${tag}<head>${policy}</head>`)
    }
    return `<!doctype html><html><head>${policy}</head><body>${source}</body></html>`
  }

  if (language === 'css') {
    return addPreviewPolicy(`<!doctype html><html><head><meta charset="utf-8"><style>${code}</style></head><body><main><h1>Style this page</h1><p>Your CSS changes appear here.</p><button>Try a button</button></main></body></html>`)
  }
  if (!cssCode) return addPreviewPolicy(code)

  const style = `<style>${cssCode}</style>`
  if (/<\/head>/i.test(code)) return addPreviewPolicy(code.replace(/<\/head>/i, `${style}</head>`))
  if (/<body[^>]*>/i.test(code)) return addPreviewPolicy(code.replace(/<body[^>]*>/i, (tag) => `${tag}${style}`))
  return addPreviewPolicy(`${style}${code}`)
}