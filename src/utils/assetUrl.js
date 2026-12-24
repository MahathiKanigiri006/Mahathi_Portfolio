export function assetUrl(path) {
  if (!path) return ''

  const value = String(path)
  if (/^(https?:|data:|blob:|#)/i.test(value)) return value

  const cleanPath = value
    .replace(/^\/+/, '')
    .replace(/^Mahathi_Portfolio\//i, '')

  const baseUrl = import.meta.env.BASE_URL || '/'
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`

  return `${normalizedBase}${encodeURI(cleanPath)}`
}
