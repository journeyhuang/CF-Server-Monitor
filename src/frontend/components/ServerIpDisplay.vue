<template>
  <div v-if="ipItems.length && variant === 'bar'" class="stat-row">
    <span class="stat-key">IP</span>
    <div class="stat-content ip-display-group ip-display-card">
      <div class="ip-items-stack">
        <button
          v-for="item in ipItems"
          :key="item.field"
          type="button"
          class="ip-copy-chip"
          :class="{ 'is-copied': copiedField === item.field }"
          :title="getCopyTitle(item)"
          @click.stop.prevent="handleCopy(item)"
        >
          <span class="ip-text">{{ renderAddress(item.address) }}</span>
          <span v-if="copiedField === item.field" class="ip-copied-icon" aria-hidden="true">✓</span>
        </button>
      </div>
      <button
        type="button"
        class="ip-mask-toggle"
        :class="{ 'is-masked': isMasked }"
        :title="toggleTitle"
        :aria-label="toggleTitle"
        @click.stop.prevent="handleToggle"
      >
        <svg v-if="!isMasked" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
          <circle cx="12" cy="12" r="3" />
        </svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
          <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
          <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
          <path d="m2 2 20 20" />
        </svg>
      </button>
    </div>
  </div>

  <div v-else-if="ipItems.length && variant === 'ring'" class="server-card-network-row">
    <span class="server-card-network-label">IP</span>
    <div class="server-card-network-values ip-display-group ip-display-card">
      <div class="ip-items-stack">
        <button
          v-for="item in ipItems"
          :key="item.field"
          type="button"
          class="ip-copy-chip"
          :class="{ 'is-copied': copiedField === item.field }"
          :title="getCopyTitle(item)"
          @click.stop.prevent="handleCopy(item)"
        >
          <span class="ip-text">{{ renderAddress(item.address) }}</span>
          <span v-if="copiedField === item.field" class="ip-copied-icon" aria-hidden="true">✓</span>
        </button>
      </div>
      <button
        type="button"
        class="ip-mask-toggle"
        :class="{ 'is-masked': isMasked }"
        :title="toggleTitle"
        :aria-label="toggleTitle"
        @click.stop.prevent="handleToggle"
      >
        <svg v-if="!isMasked" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
          <circle cx="12" cy="12" r="3" />
        </svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
          <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
          <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
          <path d="m2 2 20 20" />
        </svg>
      </button>
    </div>
  </div>

  <div v-else-if="ipItems.length && variant === 'detail'" class="sysinfo-item">
    <span class="sysinfo-label">📍 IP</span>
    <div class="sysinfo-value sysinfo-small ip-display-group ip-display-detail">
      <div class="ip-items-stack ip-items-stack-detail">
        <button
          v-for="item in ipItems"
          :key="item.field"
          type="button"
          class="ip-copy-chip ip-copy-chip-detail"
          :class="{ 'is-copied': copiedField === item.field }"
          :title="getCopyTitle(item)"
          @click.stop.prevent="handleCopy(item)"
        >
          <span class="ip-text ip-text-detail">{{ renderAddress(item.address) }}</span>
          <span v-if="copiedField === item.field" class="ip-copied-icon" aria-hidden="true">✓</span>
        </button>
      </div>
      <button
        type="button"
        class="ip-mask-toggle"
        :class="{ 'is-masked': isMasked }"
        :title="toggleTitle"
        :aria-label="toggleTitle"
        @click.stop.prevent="handleToggle"
      >
        <svg v-if="!isMasked" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
          <circle cx="12" cy="12" r="3" />
        </svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
          <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
          <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
          <path d="m2 2 20 20" />
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, onUnmounted, ref } from 'vue'
import { currentLang, useTranslation } from '../utils/i18n'
import {
  copyIpToClipboard,
  getServerIpList,
  isServerIpMasked,
  maskIpAddress,
  toggleServerIpMask
} from '../utils/ipDisplay'

const props = defineProps({
  server: {
    type: Object,
    required: true
  },
  variant: {
    type: String,
    default: 'bar'
  }
})

const TOGGLE_LABELS = {
  zh: { mask: '隐藏部分 IP', unmask: '显示完整 IP' },
  'zh-TW': { mask: '隱藏部分 IP', unmask: '顯示完整 IP' },
  ja: { mask: 'IPを一部隠す', unmask: '完全なIPを表示' },
  fr: { mask: 'Masquer partiellement l’IP', unmask: 'Afficher l’IP complète' },
  es: { mask: 'Ocultar IP parcialmente', unmask: 'Mostrar IP completa' },
  id: { mask: 'Sembunyikan sebagian IP', unmask: 'Tampilkan IP lengkap' },
  en: { mask: 'Partially mask IP', unmask: 'Show full IP' }
}

const trans = useTranslation()
const copiedField = ref('')
let copyResetTimer = null

const ipItems = computed(() => getServerIpList(props.server))
const isMasked = computed(() => isServerIpMasked(props.server?.id))

const toggleTitle = computed(() => {
  const dict = TOGGLE_LABELS[currentLang.value] || TOGGLE_LABELS.en
  return isMasked.value ? dict.unmask : dict.mask
})

const renderAddress = (address) => (isMasked.value ? maskIpAddress(address) : address)

const getCopyTitle = (item) => {
  if (copiedField.value === item.field) {
    return trans.value.copied || 'Copied!'
  }
  const copyLabel = trans.value.copy || 'Copy'
  return `${copyLabel} IP${item.family}`
}

const handleToggle = () => {
  toggleServerIpMask(props.server?.id)
}

const handleCopy = async (item) => {
  const ok = await copyIpToClipboard(item.address)
  if (!ok) return
  copiedField.value = item.field
  if (copyResetTimer) clearTimeout(copyResetTimer)
  copyResetTimer = setTimeout(() => {
    copiedField.value = ''
    copyResetTimer = null
  }, 1500)
}

onUnmounted(() => {
  if (copyResetTimer) clearTimeout(copyResetTimer)
})
</script>

<style scoped>
.ip-display-group {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}

.ip-display-card {
  justify-content: flex-end;
  flex-wrap: nowrap;
}

.ip-display-detail {
  justify-content: flex-start;
  width: 100%;
}

.ip-items-stack {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  min-width: 0;
}

.ip-items-stack-detail {
  align-items: flex-start;
}

.ip-copy-chip {
  appearance: none;
  background: transparent;
  border: none;
  padding: 0 2px;
  margin: 0;
  font-family: inherit;
  font-size: inherit;
  font-weight: inherit;
  line-height: 1.35;
  color: inherit;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  max-width: 100%;
  min-width: 0;
  border-radius: 3px;
  transition: color 0.16s ease, background-color 0.16s ease;
}

.ip-copy-chip:hover {
  color: var(--accent-cyan);
  background: var(--bg-hover);
}

.ip-copy-chip.is-copied {
  color: var(--accent-green);
}

.ip-text {
  display: inline-block;
  max-width: 195px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ip-text-detail {
  max-width: none;
  white-space: normal;
  word-break: break-all;
  text-align: left;
}

.ip-copied-icon {
  font-size: 11px;
  font-weight: 700;
  color: var(--accent-green);
  flex-shrink: 0;
}

.ip-mask-toggle {
  appearance: none;
  background: transparent;
  border: 1px solid transparent;
  padding: 2px;
  margin: 0;
  color: var(--text-secondary);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  flex-shrink: 0;
  opacity: 0.78;
  transition: color 0.16s ease, opacity 0.16s ease, border-color 0.16s ease, background-color 0.16s ease;
}

.ip-mask-toggle:hover {
  opacity: 1;
  color: var(--accent-cyan);
  border-color: var(--border-active);
  background: var(--bg-hover);
}

.ip-mask-toggle.is-masked {
  color: var(--accent-yellow);
  opacity: 0.95;
}
</style>
