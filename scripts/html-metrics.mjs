export function mainWordCount(html) {
  const main = html.match(/<main\b[^>]*>(.*?)<\/main>/is)?.[1] || ''
  const text = main
    .replace(/<(script|style|svg)\b[^>]*>.*?<\/\1>/gis, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(?:nbsp|amp|quot|lt|gt|#\d+|#x[\da-f]+);/gi, ' ')
    .trim()
  return text ? text.split(/\s+/).length : 0
}

export const wordCountPaths = new Set(['/', '/services/software-development'])
