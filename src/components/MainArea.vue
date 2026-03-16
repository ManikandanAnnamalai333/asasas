<template>
  <div class="main" :class="{ compact: ui.compactMode }">

    <div v-if="ui.navMode === 'side'" class="m-header" :class="{ sticky: ui.stickyHeader, scrolled: scrolled }">

      <div class="m-header-left">
        <button class="icon-btn mobile-toggle" @click="ui.isCollapsed = !ui.isCollapsed" title="Toggle sidebar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="3" y1="6" x2="21" y2="6"/>
            <line x1="3" y1="12" x2="21" y2="12"/>
            <line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>

        <div v-if="ui.showBreadcrumb" class="breadcrumb">
          <img :src="ui.fulllogosvg()" class="imagelogo">
          <span v-if="!ui.isMobile" class="bc-page">{{ currentPageTitle }}</span>
        </div>
      </div>

      <div class="m-header-right">         
        <button class="icon-btn theme-toggle" @click="ui.setTheme(ui.isDark ? 'light' : 'dark')">
          <Transition name="theme-icon" mode="out-in">
            <svg v-if="ui.isDark" key="sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
            </svg>
            <svg v-else key="moon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          </Transition>
        </button>

        <div v-if="ui.showNotifs" class="notif-wrap" ref="notifWrapRef">
          <button class="icon-btn bell-btn" :class="{ active: ui.notifOpen }" @click="ui.notifOpen = !ui.notifOpen">
            <svg width="18" height="18" viewBox="0 0 24 24" :fill="ui.notifOpen ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
            <div class="alert-indicator">
              <span class="dot-pulse"></span>
              <span class="dot-solid"></span>
            </div>
          </button>
          <NotificationsPanel :open="ui.notifOpen" @close="ui.notifOpen = false" />
        </div>

        <button class="icon-btn" @click="ui.openSettings()">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19.14,12.94a7.49,7.49,0,0,0,.05-.94,7.49,7.49,0,0,0-.05-.94l2.11-1.65a.5.5,0,0,0,.12-.64l-2-3.46a.5.5,0,0,0-.6-.22l-2.49,1a7.28,7.28,0,0,0-1.63-.94l-.38-2.65A.5.5,0,0,0,13.78,2H10.22a.5.5,0,0,0-.49.41L9.35,5.06a7.28,7.28,0,0,0-1.63.94l-2.49-1a.5.5,0,0,0-.6.22l-2,3.46a.5.5,0,0,0,.12.64L4.86,11.06a7.49,7.49,0,0,0-.05.94,7.49,7.49,0,0,0,.05.94L2.75,14.59a.5.5,0,0,0-.12.64l2,3.46a.5.5,0,0,0,.6.22l2.49-1a7.28,7.28,0,0,0,1.63.94l.38,2.65a.5.5,0,0,0,.49.41h3.56a.5.5,0,0,0,.49-.41l.38-2.65a7.28,7.28,0,0,0,1.63-.94l2.49,1a.5.5,0,0,0,.6-.22l2-3.46a.5.5,0,0,0-.12-.64ZM12,15.5A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z"/>
          </svg>
        </button>

        <button class="hdr-avatar" @click="goProfile">
          <span>MK</span>
        </button>
      </div>
    </div>

    <div class="m-content" ref="contentRef" @scroll="onScroll">
      <div class="m-inner" :style="contentStyle">
        <router-view />
      </div>
    </div>

    <SettingsPanel />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUIStore } from '@/stores/ui'
import SettingsPanel from '@/components/SettingsPanel.vue'
import NotificationsPanel from '@/components/NotificationsPanel.vue'

const ui = useUIStore()
const router = useRouter()
const route  = useRoute()

const scrolled    = ref(false)
const contentRef  = ref(null)
const notifWrapRef = ref(null)

const PAGE_TITLES = {
  '/':           'Dashboard',
  '/Dp-Reports':  'DP Reports',
  '/profile':     'My Profile',
}

// const currentPageTitle = computed(() =>
//   PAGE_TITLES[route.path] || route.name || 'Dashboard'
// )

const contentStyle = computed(() => ({
  maxWidth: ui.contentWidth ? ui.contentWidth + 'px' : 'none',
  margin:   ui.contentWidth ? '0 auto' : undefined,
  padding:  `var(--pad, 24px)`,
}))

function onScroll(e) { scrolled.value = e.target.scrollTop > 8 }
function goProfile() { try { router.push('/profile') } catch {} }

function handleClickOutside(e) {
  if (notifWrapRef.value && !notifWrapRef.value.contains(e.target)) {
    ui.notifOpen = false
  }
}

onMounted(()    => document.addEventListener('mousedown', handleClickOutside))
onBeforeUnmount(()=> document.removeEventListener('mousedown', handleClickOutside))
</script>

<style scoped>
/* ── Layout ── */
.main {
  flex: 1; display: flex; flex-direction: column; overflow: hidden;
  background: var(--bg); transition: all var(--tr);
}

.m-header {
  height: 56px; background: var(--surface); border-bottom: 1px solid var(--border);
  display: flex; align-items: center; padding: 0 20px; gap: 10px;
  flex-shrink: 0; transition: box-shadow var(--tr), background var(--tr);
  z-index: 10;
}
.m-header.sticky   { position: sticky; top: 0; }
.m-header.scrolled { box-shadow: var(--sh-sm); }

.m-header-left  { display: flex; align-items: center; gap: 10px; flex: 1; min-width: 0; }
.m-header-right { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }

.imagelogo { width: 180px; transition: width 0.3s; }

/* ── UI Elements ── */
.icon-btn {
  width: 34px; height: 34px; border-radius: 9px;
  border: 1px solid var(--border); background: transparent;
  color: var(--text-muted); display: flex; align-items: center; justify-content: center;
  cursor: pointer; transition: all var(--tr); position: relative;
}
.icon-btn:hover, .icon-btn.active {
  border-color: var(--accent); color: var(--accent); background: var(--accent-soft);
}

/* Hamburger only visible on small screens */
.mobile-toggle { display: none; } 

.hdr-avatar {
  width: 34px; height: 34px; border-radius: 9px;
  background: linear-gradient(135deg, var(--accent), var(--accent-dark));
  display: flex; align-items: center; justify-content: center;
  color: #fff; font-size: 11px; font-weight: 800; border: none; cursor: pointer;
}

/* Bell Styles */
.bell-btn:hover, .bell-btn.active {
  color: #ff9800; background: rgba(255, 152, 0, 0.1); border-color: rgba(255, 152, 0, 0.4);
}
.alert-indicator { position: absolute; top: 6px; right: 6px; display: flex; width: 10px; height: 10px; }
.dot-solid { width: 7px; height: 7px; border-radius: 50%; background: #ff3b30; border: 1.5px solid var(--surface); z-index: 2; }
.dot-pulse { position: absolute; width: 100%; height: 100%; background: #ff3b30; border-radius: 50%; opacity: 0.6; animation: bell-ping 1.5s infinite; }

@keyframes bell-ping { 75%, 100% { transform: scale(3); opacity: 0; } }

/* ── RESPONSIVE RULES ── */
@media (max-width: 768px) {
  .m-header { padding: 0 12px; height: 50px; }
  .imagelogo { display: non1e !important;width: 110px; }
  .mobile-toggle { display: flex !important; }
  .m-header-right { gap: 4px; }
  .icon-btn { width: 32px; height: 32px; }
}

.theme-icon-enter-active, .theme-icon-leave-active { transition: opacity .18s ease, transform .18s ease; }
.theme-icon-enter-from { opacity: 0; transform: rotate(-30deg) scale(0.7); }
.theme-icon-leave-to   { opacity: 0; transform: rotate(30deg)  scale(0.7); }

.m-content { flex: 1; overflow-y: auto; }
.m-inner   { min-height: 100%; }
</style>