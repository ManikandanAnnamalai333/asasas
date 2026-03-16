<template>
  <Teleport to="body">
    <!-- Backdrop -->
    <Transition name="fade">
      <div v-if="ui.settingsOpen" class="fluent-backdrop" @click="ui.closeSettings()" />
    </Transition>

    <!-- Panel -->
    <Transition name="sp-slide">
      <div v-if="ui.settingsOpen" class="sp-panel" :class="{ 'dark': ui.isDark }">

        <!-- Header -->
        <div class="sp-head">
          <div class="sp-head-left">
            <div class="sp-ico">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.14,12.94a7.49,7.49,0,0,0,.05-.94,7.49,7.49,0,0,0-.05-.94l2.11-1.65a.5.5,0,0,0,.12-.64l-2-3.46a.5.5,0,0,0-.6.22l-2.49,1a7.28,7.28,0,0,0-1.63-.94l-.38-2.65A.5.5,0,0,0,13.78,2H10.22a.5.5,0,0,0-.49.41L9.35,5.06a7.28,7.28,0,0,0-1.63.94l-2.49-1a.5.5,0,0,0-.6.22l-2,3.46a.5.5,0,0,0,.12.64L4.86,11.06a7.49,7.49,0,0,0-.05.94,7.49,7.49,0,0,0,.05.94L2.75,14.59a.5.5,0,0,0-.12.64l2,3.46a.5.5,0,0,0,.6.22l2.49-1a7.28,7.28,0,0,0,1.63.94l.38,2.65a.5.5,0,0,0,.49.41h3.56a.5.5,0,0,0,.49-.41l.38-2.65a7.28,7.28,0,0,0,1.63-.94l2.49,1a.5.5,0,0,0,.62-.22l2-3.46a.5.5,0,0,0-.12-.64ZM12,15.5A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z"/>
              </svg>
            </div>
            <div class="header-text">
              <div class="sp-title">Settings</div>
              <div class="sp-sub">Personalize Interface</div>
            </div>
          </div>
          <button class="sp-x" @click="ui.closeSettings()">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <!-- Scrollable Body -->
        <div class="sp-body">

          <!-- Section: Appearance -->
          <section class="sp-sec">
            <div class="sp-sec-hd">Appearance</div>
            <div class="two-col">
              <button class="theme-card" :class="{ active: !ui.isDark }" @click="ui.setTheme('light')">
                <div class="theme-thumb light-thumb">
                  <div class="tt-mockup">
                    <div class="tt-mock-side"></div>
                    <div class="tt-mock-main"></div>
                  </div>
                </div>
                <span>Light</span>
              </button>
              <button class="theme-card" :class="{ active: ui.isDark }" @click="ui.setTheme('dark')">
                <div class="theme-thumb dark-thumb">
                  <div class="tt-mockup">
                    <div class="tt-mock-side"></div>
                    <div class="tt-mock-main"></div>
                  </div>
                </div>
                <span>Dark</span>
              </button>
            </div>
          </section>

          <!-- Section: Accent Color -->
          <section class="sp-sec">
            <div class="sp-sec-hd">Accent color</div>
            <div class="swatches">
              <button
                v-for="sw in swatches" :key="sw.id"
                class="sw-btn"
                :style="{ background: sw.hex }"
                :class="{ active: ui.accentId === sw.id }"
                @click="ui.setAccent(sw.id)"
              >
                <svg v-if="ui.accentId === sw.id" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="4" width="10" height="10">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </button>
            </div>
          </section>

          <!-- Section: Nav Layout -->
          <section class="sp-sec">
            <div class="sp-sec-hd">Navigation layout</div>
            <div class="two-col">
              <button class="nav-card" :class="{ active: ui.navMode === 'side' }" @click="ui.setNavMode('side')">
                <div class="nav-thumb">
                  <div class="nt-side active"></div>
                  <div class="nt-body"><div class="nt-bar"></div><div class="nt-area"></div></div>
                </div>
                <span>Sidebar</span>
              </button>
              <button class="nav-card" :class="{ active: ui.navMode === 'top' }" @click="ui.setNavMode('top')">
                <div class="nav-thumb top-t">
                  <div class="nt-topbar active"></div>
                  <div class="nt-area"></div>
                </div>
                <span>Top Bar</span>
              </button>
            </div>
          </section>

          <!-- Sidebar Width Slider -->
          <!-- <Transition name="collapse">
            <section v-if="ui.navMode === 'side' && !ui.isCollapsed" class="sp-sec">
              <div class="sp-sec-hd">Sidebar width <span class="val-badge">{{ ui.sidebarWidth }}px</span></div>
              <div class="range-row">
                <input type="range" min="180" max="320" step="10" :value="ui.sidebarWidth"
                       @input="ui.setSidebarWidth(+$event.target.value)" class="fluent-range" />
              </div>
            </section>
          </Transition> -->

          <!-- Section: Font Size -->
          <section class="sp-sec">
            <div class="sp-sec-hd">System font size <span class="val-badge">{{ ui.fontSize }}px</span></div>
            <div class="font-ctrl">
              <button class="font-btn" @click="ui.setFontSize(Math.max(11, ui.fontSize - 1))">A-</button>
              <input type="range" min="11" max="17" step="1" :value="ui.fontSize"
                     @input="ui.setFontSize(+$event.target.value)" class="fluent-range" />
              <button class="font-btn" @click="ui.setFontSize(Math.min(17, ui.fontSize + 1))">A+</button>
            </div>
            <div class="font-preview" :style="{ fontSize: ui.fontSize + 'px' }">
              Aa - Experience the interface
            </div>
          </section>

          <!-- Fullscreen Display -->
          <section class="sp-sec">
            <div class="sp-sec-hd">Display</div>
            <button class="fs-btn" @click="toggleFullscreen">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path v-if="!isFs" d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>
                <path v-else d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/>
              </svg>
              {{ isFs ? 'Exit Full Screen' : 'Enter Full Screen' }}
              <span class="fs-kbd">F11</span>
            </button>
          </section>

          <!-- Features Toggle List -->
          <section class="sp-sec">
            <div class="sp-sec-hd">Features</div>
            <div class="toggle-list">
              <div v-for="t in toggleList" :key="t.key" class="tgl-row">
                <div class="tgl-info">
                  <div class="tgl-name">{{ t.label }}</div>
                  <div class="tgl-desc">{{ t.sub }}</div>
                </div>
                <button class="fluent-switch" :class="{ on: t.get() }" @click="t.action()"></button>
              </div>
            </div>
          </section>

          <!-- Reset Button -->
          <section class="sp-sec reset-sec">
            <button class="reset-btn" @click="ui.resetSettings()">
              Reset to system defaults
            </button>
          </section>

        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useUIStore } from '@/stores/ui'
const ui = useUIStore()

const isFs = ref(false)

const swatches = [
  { id:'indigo', hex:'#4f6bed' },
  { id:'blue',   hex:'#0078d4' },
  { id:'violet', hex:'#881798' },
  { id:'cyan',   hex:'#00b7c3' },
  { id:'emerald',hex:'#107c10' },
  { id:'rose',   hex:'#e81123' },
  { id:'amber',  hex:'#ff8c00' },
]

const toggleList = computed(() => [
  {
    key: 'navHide',
    label: 'Navigation Visibility',
    sub: 'Show or hide the main navigation bars',
    get: () => !ui.navHidden,
    action: () => ui.toggleNavHide(),
  },
  {
    key: 'notifs',
    label: 'Notification Center',
    sub: 'Show bell and notification updates',
    get: () => ui.showNotifs,
    action: () => ui.toggleNotifs(),
  },
  {
    key: 'sticky',
    label: 'Sticky Header',
    sub: 'Keep navigation pinned at the top',
    get: () => ui.stickyHeader,
    action: () => ui.toggleStickyHeader(),
  },
  {
    key: 'compact',
    label: 'Compact Density',
    sub: 'Higher information density across UI',
    get: () => ui.compactMode,
    action: () => ui.toggleCompact(),
  },
])

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.().then(() => { isFs.value = true }).catch(() => {})
  } else {
    document.exitFullscreen?.().then(() => { isFs.value = false }).catch(() => {})
  }
}
const onFsChange = () => { isFs.value = !!document.fullscreenElement }
function onKeyDown(e) {
  if (e.key === 'F11') { e.preventDefault(); toggleFullscreen() }
}
onMounted(() => {
  document.addEventListener('fullscreenchange', onFsChange)
  document.addEventListener('keydown', onKeyDown)
})
onBeforeUnmount(() => {
  document.removeEventListener('fullscreenchange', onFsChange)
  document.removeEventListener('keydown', onKeyDown)
})
</script>

<style scoped>
/* ── Microsoft Fluent Variables & Shell ── */
.fluent-backdrop {
  position: fixed; inset: 0; background: rgba(0,0,0,0.15); z-index: 498;
}

.sp-panel {
  --f-bg: rgba(243, 243, 243, 0.85);
  --f-surface: #ffffff;
  --f-text: #201f1e;
  --f-text-sec: #605e5c;
  --f-border: #e0e0e0;
  --f-accent: #0078d4;

  position: fixed; top: 0; right: 0; bottom: 0; width: 330px; z-index: 1000;
  display: flex; flex-direction: column;
  background: var(--f-bg);
  backdrop-filter: blur(20px) saturate(180%);
  border-left: 1px solid var(--f-border);
  box-shadow: -8px 0 24px rgba(0,0,0,0.08);
  font-family: 'Segoe UI', system-ui, sans-serif;
  color: var(--f-text);
}

.sp-panel.dark {
  --f-bg: rgba(32, 32, 32, 0.85);
  --f-surface: #2b2b2b;
  --f-text: #ffffff;
  --f-text-sec: #a19f9d;
  --f-border: #3c3c3c;
  --f-accent: #4cc2ff;
}

/* ── Header ── */
.sp-head {
  padding: 24px 20px 16px;
  display: flex; align-items: center; justify-content: space-between;
}
.sp-head-left { display: flex; align-items: center; gap: 12px; }
.sp-ico { color: var(--f-accent); }
.sp-title { font-size: 18px; font-weight: 600; }
.sp-sub { font-size: 12px; color: var(--f-text-sec); }

.sp-x {
  padding: 8px; border-radius: 4px; border: none; background: transparent;
  cursor: pointer; color: var(--f-text); transition: background 0.1s;
}
.sp-x:hover { background: rgba(0,0,0,0.05); }
.dark .sp-x:hover { background: rgba(255,255,255,0.1); }

/* ── Body ── */
.sp-body { flex: 1; overflow-y: auto; padding: 0 20px 24px; scrollbar-width: thin; }
.sp-sec { margin-bottom: 28px; }
.sp-sec-hd {
  font-size: 14px; font-weight: 600; margin-bottom: 12px;
  display: flex; align-items: center; justify-content: space-between;
}
.val-badge { font-weight: 400; color: var(--f-accent); font-size: 12px; }

/* ── Theme Cards ── */
.two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.theme-card, .nav-card {
  background: var(--f-surface); border: 1px solid var(--f-border);
  border-radius: 6px; padding: 8px; cursor: pointer;
  display: flex; flex-direction: column; align-items: center; gap: 8px;
  transition: all 0.1s;
}
.theme-card span, .nav-card span { font-size: 12px; color: var(--f-text); }
.theme-card.active, .nav-card.active { border: 2px solid var(--f-accent); padding: 7px; }

.theme-thumb { width: 100%; height: 50px; border-radius: 4px; position: relative; }
.light-thumb { background: #f3f3f3; }
.dark-thumb { background: #1a1a1a; }
.tt-mockup { position: absolute; inset: 10px; border: 1px solid var(--f-border); display: flex; }
.tt-mock-side { width: 30%; background: var(--f-accent); opacity: 0.2; }
.tt-mock-main { flex: 1; border-left: 1px solid var(--f-border); }

/* ── Swatches ── */
.swatches { display: flex; gap: 8px; flex-wrap: wrap; }
.sw-btn {
  width: 28px; height: 28px; border-radius: 50%; border: 1px solid rgba(0,0,0,0.1);
  cursor: pointer; display: flex; align-items: center; justify-content: center;
}
.sw-btn.active { outline: 2px solid var(--f-text); outline-offset: 2px; }

/* ── Nav Mockups ── */
.nav-thumb { width: 100%; height: 44px; display: flex; padding: 4px; gap: 3px; background: var(--f-bg); border-radius: 4px; }
.nt-side { width: 12px; background: var(--f-border); border-radius: 2px; }
.nt-side.active { background: var(--f-accent); }
.nt-topbar { height: 8px; background: var(--f-border); border-radius: 2px; }
.nt-topbar.active { background: var(--f-accent); }
.nt-body { flex: 1; display: flex; flex-direction: column; gap: 3px; }
.nt-bar { height: 8px; background: var(--f-border); border-radius: 2px; opacity: 0.5; }
.nt-area { flex: 1; background: var(--f-border); border-radius: 2px; opacity: 0.3; }

/* ── Sliders ── */
.fluent-range {
  flex: 1; accent-color: var(--f-accent); height: 4px; cursor: pointer;
}

/* ── Font Controls ── */
.font-ctrl { display: flex; align-items: center; gap: 12px; margin-bottom: 8px; }
.font-btn {
  background: var(--f-surface); border: 1px solid var(--f-border);
  padding: 4px 12px; border-radius: 4px; color: var(--f-text); cursor: pointer;
}
.font-preview {
  font-style: italic; font-size: 13px; color: var(--f-text-sec);
  padding: 10px; background: var(--f-surface); border-radius: 6px;
}

/* ── Fullscreen Button ── */
.fs-btn {
  width: 100%; padding: 10px; border-radius: 6px; background: var(--f-accent);
  color: #fff; border: none; cursor: pointer; display: flex; align-items: center; gap: 10px;
  font-weight: 600; font-size: 13px;
}
.fs-kbd { margin-left: auto; font-size: 10px; opacity: 0.8; background: rgba(0,0,0,0.2); padding: 2px 6px; border-radius: 3px; }

/* ── Toggle Switch (Fluent) ── */
.toggle-list { background: var(--f-surface); border: 1px solid var(--f-border); border-radius: 6px; }
.tgl-row {
  display: flex; align-items: center; justify-content: space-between;
  padding: 12px 16px; border-bottom: 1px solid var(--f-border);
}
.tgl-row:last-child { border-bottom: none; }
.tgl-name { font-size: 13px; font-weight: 500; }
.tgl-desc { font-size: 11px; color: var(--f-text-sec); }

.fluent-switch {
  width: 40px; height: 20px; border-radius: 10px; border: 1px solid #605e5c;
  background: transparent; position: relative; cursor: pointer; transition: 0.2s;
}
.fluent-switch::after {
  content: ''; position: absolute; top: 3px; left: 4px; width: 12px; height: 12px;
  background: #605e5c; border-radius: 50%; transition: 0.2s;
}
.fluent-switch.on { background: var(--f-accent); border-color: var(--f-accent); }
.fluent-switch.on::after { transform: translateX(18px); background: #fff; }

/* ── Reset ── */
.reset-sec { margin-top: 40px; }
.reset-btn {
  width: 100%; padding: 10px; border: 1px solid var(--f-border);font-weight: bold;
  background: rgb(255, 140, 0); border-radius: 6px; color: var(--f-text); cursor: pointer;
}
/* .reset-btn:hover { background: var(--f-bg); } */

/* ── Transitions ── */
.sp-slide-enter-active, .sp-slide-leave-active { transition: transform 0.3s cubic-bezier(0.7, 0, 0.3, 1); }
.sp-slide-enter-from, .sp-slide-leave-to { transform: translateX(100%); }
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
.collapse-enter-active, .collapse-leave-active { transition: all 0.2s; overflow: hidden; }
.collapse-enter-from, .collapse-leave-to { opacity: 0; max-height: 0; }
</style>