const LIST_HEADING_RE = /^#{4,6}\s+(?:(\d+\.)|([a-z]\.)|([-*]\s+))(.+)$/i
const STANDALONE_EM_NUM_RE = /^\*(\d+\.\s+[^*]+)\*\s*$/
const STANDALONE_BOLD_ITALIC_RE = /^\*\*\*([^*]+)\*\*\*\s*$/

/**
 * Normalizes common Markdown authoring quirks at render time so every lesson
 * note displays consistently without manually rewriting each .md file.
 * Fenced code blocks (``` / ~~~) are left completely untouched.
 */
export function normalizeNoteMarkdown(raw) {
  if (typeof raw !== 'string' || !raw) return ''

  const lines = raw.replace(/\r\n?/g, '\n').split('\n')
  const result = []
  let inFence = false
  let fenceChar = ''
  let sawH1 = false

  let i = 0
  while (i < lines.length) {
    const line = lines[i]

    // Track fenced code blocks and pass them through untouched.
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})/)
    if (fenceMatch) {
      const markerChar = fenceMatch[1][0]
      if (!inFence) {
        inFence = true
        fenceChar = markerChar
      } else if (markerChar === fenceChar) {
        inFence = false
        fenceChar = ''
      }
      result.push(line)
      i += 1
      continue
    }

    if (inFence) {
      result.push(line)
      i += 1
      continue
    }

    // Collapse accidental double/triple blockquotes (>> / >>>) and strip headings inside blockquotes (> ## ...).
    let normalized = line.replace(/^>{2,}\s?/, '> ')
    normalized = normalized.replace(/^>\s+#{1,6}\s+/, '> ')

    // Fix missing space between sentence punctuation and an inline label like `.*Example:*` or `.**Note:**`.
    normalized = normalized.replace(/([.!?])(\*{1,2}[A-Z][^*\n]{1,30}:\*{1,2})/g, '$1 $2')

    // Convert consecutive ####/#####/###### list-like lines into real Markdown lists.
    if (LIST_HEADING_RE.test(normalized)) {
      let end = i + 1
      while (end < lines.length && LIST_HEADING_RE.test(lines[end])) {
        end += 1
      }
      if (end - i >= 2) {
        if (result.length > 0 && result[result.length - 1].trim() !== '') {
          result.push('')
        }
        for (let j = i; j < end; j += 1) {
          const m = lines[j].match(LIST_HEADING_RE)
          const [, numPrefix, , , body] = m
          result.push(numPrefix ? `${numPrefix} ${body.trim()}` : `- ${body.trim()}`)
        }
        i = end
        continue
      }
    }

    // Keep only the first # H1 as H1; demote any extra # heading in the body to H2.
    if (/^#\s+/.test(normalized)) {
      if (sawH1) {
        normalized = normalized.replace(/^#\s+/, '## ')
      } else {
        sawH1 = true
      }
    }

    // Promote standalone `*1. Heading*` lines to `### 1. Heading`.
    if (STANDALONE_EM_NUM_RE.test(normalized)) {
      normalized = normalized.replace(STANDALONE_EM_NUM_RE, '### $1')
    }

    // Soften standalone `***Label:**` lines to clean bold labels.
    if (STANDALONE_BOLD_ITALIC_RE.test(normalized)) {
      normalized = normalized.replace(STANDALONE_BOLD_ITALIC_RE, '**$1**')
    }

    result.push(normalized)
    i += 1
  }

  return result.join('\n')
}

function extractText(node) {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(extractText).join('')
  if (node?.props?.children) return extractText(node.props.children)
  return ''
}

/**
 * Classifies blockquotes starting with common study labels so they render as
 * consistent callout boxes automatically (no custom MDX syntax required).
 */
export function getCalloutVariant(children) {
  const text = extractText(children).trim()
  if (/^(warning|caution|important)\s*:/i.test(text)) return 'warning'
  if (/^(examples?|example of\b)[^:\n]*:/i.test(text)) return 'example'
  if (/^(note|remember|tip|tips)\b[^:\n]*:/i.test(text)) return 'note'
  return null
}
