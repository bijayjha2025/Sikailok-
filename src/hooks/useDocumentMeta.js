import { useEffect } from 'react'

function upsertMeta(name, content) {
  let tag = document.head.querySelector(`meta[name="${name}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute('name', name)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function removeMeta(name) {
  const tag = document.head.querySelector(`meta[name="${name}"]`)
  if (tag) tag.remove()
}

export function extractMetaDescription(markdown, fallback, maxLength = 155) {
  if (typeof markdown !== 'string' || !markdown.trim()) return fallback

  const cleaned = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/^\s*#{1,6}\s+.*$/gm, ' ')
    .replace(/^\s*\|.*\|\s*$/gm, ' ')
    .replace(/^\s*[-*+]\s+/gm, ' ')
    .replace(/^\s*\d+\.\s+/gm, ' ')
    .replace(/^\s*>\s*/gm, ' ')
    .replace(/^\s*---+\s*$/gm, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/`<(\/?[a-zA-Z0-9-]+)>`/g, '$1')
    .replace(/[`*_~]+/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  if (cleaned.length < 40) return fallback
  if (cleaned.length <= maxLength) return cleaned

  const sliced = cleaned.slice(0, maxLength - 1)
  const lastSpace = sliced.lastIndexOf(' ')
  const trimmed = lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced
  return `${trimmed.replace(/[.,;:!?-]+$/, '')}…`
}

export function useDocumentMeta({ title, description, robots }) {
  useEffect(() => {
    if (title) document.title = title
    if (description) upsertMeta('description', description)
    if (robots) upsertMeta('robots', robots)
    else removeMeta('robots')
  }, [title, description, robots])
}