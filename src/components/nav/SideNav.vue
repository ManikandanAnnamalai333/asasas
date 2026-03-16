<template>
  <Transition name="fade">
    <div 
      v-if="!ui.isCollapsed" 
      class="mobile-overlay" 
      @click="ui.toggleCollapse()"
    ></div>
  </Transition>

  <aside 
    class="fluent-sidebar" 
    :class="{ 'is-hidden-mobile': ui.isCollapsed, 'is-collapsed-desktop': ui.isCollapsed }"
  >
    <div class="fs-header">
      <button class="hamburger-toggle" @click="ui.toggleCollapse()">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>
      
      <Transition name="fade">
        <div v-if="!ui.isCollapsed" class="brand-box">
          <img v-if="ui.fulllogosvg()" :src="ui.fulllogosvg()" class="logo-img" />
          <span v-else class="logo-text">PORTAL</span>
        </div>
      </Transition>
    </div>

    <nav class="fs-nav">
      <div v-for="group in NAV" :key="group.group" class="nav-group">
        <div v-if="!ui.isCollapsed" class="group-label">{{ group.group }}</div>
        
        <button
          v-for="link in group.links"
          :key="link.id"
          class="nav-link"
          :class="{ 'active': ui.activeId === link.id }"
          @click="handleNavClick(link.id)"
        >
          <div class="active-bar"></div>
          <i :class="[link.icon || 'pi pi-th-large', 'nav-icon']"></i>
          <span class="nav-label">{{ link.label }}</span>
        </button>
      </div>
    </nav>

    <div class="fs-footer">
      <button class="nav-link" @click="ui.openSettings()">
        <i class="pi pi-cog nav-icon"></i>
        <span class="nav-label">Settings</span>
      </button>
    </div>
  </aside>
</template>

<script setup>
import { useUIStore } from '@/stores/ui'
import { useNavData } from '@/composables/useNavData'

const ui = useUIStore()
const { NAV } = useNavData()

function handleNavClick(id) {
  ui.activeId = id
  ui.openFlyout(id) 
  // Auto-close toggle menu on mobile after selection
  if (window.innerWidth <= 768) ui.isCollapsed = true
}
</script>

<style scoped>
/* ── BASE SIDEBAR (DESKTOP) ── */
.fluent-sidebar {
  --bg-color: #1c355e;
  --width-full: 260px;
  --width-collapsed: 70px;
  --transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  width: var(--width-full);
  height: 100vh;
  background: var(--bg-color);
  color: white;
  display: flex;
  flex-direction: column;
  transition: width var(--transition), transform var(--transition);
  z-index: 1001;
  position: relative;
}

/* Desktop Collapsed State */
.is-collapsed-desktop {
  width: var(--width-collapsed);
}

/* ── HEADER & TOGGLE ── */
.fs-header {
  height: 64px;
  display: flex;
  align-items: center;
  padding: 0 18px;
  gap: 12px;
}
.hamburger-toggle {
  background: transparent; border: none; color: white; cursor: pointer;
  width: 38px; height: 38px; border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  transition: background 0.2s;
}
.hamburger-toggle:hover { background: rgba(255,255,255,0.1); }

.logo-img { height: 24px; filter: brightness(0) invert(1); }
.logo-text { font-weight: 700; font-size: 1.2rem; }

/* ── NAV LINKS ── */
.fs-nav { flex: 1; padding: 12px 8px; overflow-y: auto; }
.nav-link {
  position: relative; display: flex; align-items: center;
  width: 100%; height: 48px; padding: 0 14px; margin-bottom: 4px;
  background: transparent; border: none; color: rgba(255,255,255,0.7);
  cursor: pointer; border-radius: 8px; transition: all 0.2s;
}
.nav-link:hover { background: rgba(255,255,255,0.08); color: white; }
.nav-link.active { background: rgba(255,255,255,0.15); color: white; }

.nav-icon { font-size: 1.2rem; width: 24px; text-align: center; }
.nav-label { margin-left: 14px; font-size: 0.95rem; white-space: nowrap; }

/* Desktop Collapsed Items: Stacked */
.is-collapsed-desktop .nav-link {
  flex-direction: column; height: 64px; justify-content: center; padding: 0;
}
.is-collapsed-desktop .nav-label {
  margin-left: 0; font-size: 0.65rem; margin-top: 4px; opacity: 0.8;
}

.active-bar {
  position: absolute; left: 0; top: 12px; bottom: 12px; width: 3px;
  background: #60cdff; border-radius: 0 4px 4px 0; display: none;
}
.active .active-bar { display: block; }

/* ── MOBILE TOGGLE DESIGN ── */
@media (max-width: 768px) {
  .mobile-overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,0.5);
    backdrop-filter: blur(3px); z-index: 1000;
  }

  .fluent-sidebar {
    position: fixed;
    top: 0; left: 0;
    width: 280px !important; /* Fixed width for mobile drawer */
    transform: translateX(0); /* Default open state */
    box-shadow: 20px 0 50px rgba(0,0,0,0.3);
  }

  /* When "Collapsed" on mobile, the toggle slides it completely OUT */
  .is-hidden-mobile {
    transform: translateX(-100%);
  }

  /* Force horizontal layout on mobile toggle regardless of collapsed state */
  .nav-link {
    flex-direction: row !important;
    height: 52px !important;
    padding: 0 20px !important;
  }
  .nav-label {
    display: block !important;
    margin-left: 15px !important;
    font-size: 1rem !important;
  }
}

/* Animations */
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>