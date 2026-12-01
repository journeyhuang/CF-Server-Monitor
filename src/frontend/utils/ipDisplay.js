import { reactive } from 'vue'

const maskedServers = reactive({})

export const normalizePublicIpValue = (value) => String(value ?? '').trim()

export const isPublicIpAvailable = (value) => {
  const normalized = normalizePublicIpValue(value)
  if (!normalized) return false
  const lower = normalized.toLowerCase()
  return lower !== '0' && lower !== 'false' && lower !== 'null' && lower !== 'undefined'
}

export const getDisplayableIpAddress = (value) => {
  const normalized = normalizePublicIpValue(value)
  if (!isPublicIpAvailable(normalized) || normalized === '1') return ''
  return normalized
}

export const getServerIpList = (server) => {
  if (!server || typeof server !== 'object') return []
  const v4 = getDisplayableIpAddress(server.ip_v4)
  const v6 = getDisplayableIpAddress(server.ip_v6)
  const list = []
  if (v4) list.push({ field: 'ip_v4', family: 'v4', address: v4 })
  if (v6) list.push({ field: 'ip_v6', family: 'v6', address: v6 })
  return list
}

export const maskIpAddress = (ip) => {
  const raw = normalizePublicIpValue(ip).replace(/^\[|\]$/g, '')
  if (!raw) return ''

  const mappedMatch = raw.match(/^::ffff:(\d{1,3})\.(\d{1,3})\.\d{1,3}\.\d{1,3}$/i)
  if (mappedMatch) {
    return `::ffff:${mappedMatch[1]}.${mappedMatch[2]}.*.*`
  }

  if (raw.includes('.') && !raw.includes(':')) {
    const parts = raw.split('.')
    if (parts.length === 4) {
      return `${parts[0]}.${parts[1]}.*.*`
    }
  }

  if (raw.includes(':')) {
    const groups = raw.split(':').filter(Boolean)
    if (groups.length >= 2) {
      return `${groups[0]}:${groups[1]}:*:*`
    }
    if (groups.length === 1) {
      return raw.startsWith('::') ? '::*' : `${groups[0]}::*`
    }
    return '::*'
  }

  const half = Math.max(1, Math.floor(raw.length / 2))
  return `${raw.slice(0, half)}***`
}

const getMaskKey = (serverId) => String(serverId || '__default__')

export const isServerIpMasked = (serverId) => Boolean(maskedServers[getMaskKey(serverId)])

export const toggleServerIpMask = (serverId) => {
  const key = getMaskKey(serverId)
  maskedServers[key] = !maskedServers[key]
  return maskedServers[key]
}

export const copyIpToClipboard = async (text) => {
  const value = normalizePublicIpValue(text)
  if (!value || typeof window === 'undefined') return false

  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value)
      return true
    } catch (_) {
      // Fall back to execCommand('copy') below.
    }
  }

  if (typeof document === 'undefined') return false
  try {
    const textarea = document.createElement('textarea')
    textarea.value = value
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    textarea.style.pointerEvents = 'none'
    document.body.appendChild(textarea)
    textarea.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(textarea)
    return Boolean(ok)
  } catch (_) {
    return false
  }
}
