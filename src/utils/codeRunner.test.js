import { describe, expect, it } from 'vitest'
import { buildPreviewSource, outputsMatch, runWorker } from './codeRunner.js'

describe('code runner helpers', () => {
  it('matches output while ignoring line-ending differences and trailing whitespace', () => {
    expect(outputsMatch('first  \r\nsecond\t', 'first\nsecond')).toBe(true)
    expect(outputsMatch('first\nsecond', 'first\nthird')).toBe(false)
  })

  it('keeps HTML previews network-restricted while adding their CSS', () => {
    const preview = buildPreviewSource(
      'html',
      '<!doctype html><html><head><title>Lesson</title></head><body><h1>Lesson</h1></body></html>',
      'h1 { color: red; }',
    )

    expect(preview).toContain("default-src 'none'")
    expect(preview).toContain("img-src data: blob:")
    expect(preview).toContain('<style>h1 { color: red; }</style>')
  })

  it('applies the preview policy to CSS-only examples and leaves code runners untouched', () => {
    expect(buildPreviewSource('css', 'h1 { color: red; }', '')).toContain("default-src 'none'")
    expect(buildPreviewSource('python', 'print("hello")', '')).toBe('print("hello")')
  })

  it('rejects programs above the execution size limit before starting a worker', async () => {
    await expect(runWorker('', { code: 'x'.repeat(100_001) }))
      .rejects.toThrow('100,000 characters')
  })
})
