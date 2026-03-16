<template>
  <Transition name="fade">
    <div 
      v-if="!ui.isCollapsed && isMobile" 
      class="mobile-overlay" 
      @click="ui.toggleCollapse()"
    ></div>
  </Transition>

  <aside 
    class="fluent-sidebar" 
    :class="[
      { 
        'is-hidden-mobile': ui.isCollapsed && isMobile,
        'is-collapsed-desktop': ui.isCollapsed && !isMobile
      }
    ]"
  >
    <div class="fs-header">
      <button class="hamburger-toggle" @click="ui.toggleCollapse()" :aria-label="ui.isCollapsed ? 'Expand menu' : 'Collapse menu'">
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
        <Transition name="fade">
          <div v-if="!ui.isCollapsed" class="group-label">{{ group.group }}</div>
        </Transition>
        
        <button
          v-for="link in group.links"
          :key="link.id"
          class="nav-link"
          :class="{ 
            'active': ui.activeId === link.id,
            'has-badge': link.badge
          }"
          @click="handleNavClick(link)"
          @mouseenter="handleItemHover(link.id)"
          @mouseleave="handleItemLeave"
        >
          <div class="active-bar"></div>
          
          <div class="link-content" :class="{ 'collapsed': ui.isCollapsed && !isMobile }">
            <div class="icon-wrapper">
              <i :class="[link.icon || 'pi pi-th-large', 'nav-icon']"></i>
              <span v-if="link.badge" class="badge">{{ link.badge }}</span>
            </div>
            
            <!-- Label below icon in collapsed mode -->
            <span v-if="ui.isCollapsed && !isMobile" class="nav-label-collapsed">{{ link.label }}</span>
            
            <!-- Regular label in expanded mode -->
            <Transition name="fade">
              <span v-if="!ui.isCollapsed" class="nav-label">{{ link.label }}</span>
            </Transition>
          </div>
        </button>
      </div>
    </nav>

    <div class="fs-footer">
      <button 
        class="nav-link settings-btn" 
        @click="ui.openSettings()"
        @mouseenter="handleItemHover('settings')"
        @mouseleave="handleItemLeave"
      >
        <div class="link-content" :class="{ 'collapsed': ui.isCollapsed && !isMobile }">
          <i class="pi pi-cog nav-icon"></i>
          
          <!-- Label below icon in collapsed mode -->
          <span v-if="ui.isCollapsed && !isMobile" class="nav-label-collapsed">Settings</span>
          
          <!-- Regular label in expanded mode -->
          <Transition name="fade">
            <span v-if="!ui.isCollapsed" class="nav-label">Settings</span>
          </Transition>
        </div>
      </button>

      <!-- User Profile (Mobile Only) -->
      <Transition name="slide-up">
        <div v-if="isMobile && !ui.isCollapsed" class="mobile-profile">
          <div class="profile-avatar">
            <img src="https://ui-avatars.com/api/?name=User&background=1c355e&color=fff" alt="User" />
          </div>
          <div class="profile-info">
            <span class="profile-name">John Doe</span>
            <span class="profile-role">Administrator</span>
          </div>
        </div>
      </Transition>
    </div>
  </aside>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useUIStore } from '@/stores/ui'
import { useNavData } from '@/composables/useNavData'

const ui = useUIStore()
const { NAV } = useNavData()

// Responsive state
const isMobile = ref(false)

// Check mobile on mount and resize
const checkMobile = () => {
  isMobile.value = window.innerWidth <= 768
  // Auto-collapse on mobile when switching to mobile view
  if (isMobile.value) {
    ui.isCollapsed = true
  }
}

onMounted(() => {
  checkMobile()
  window.addEventListener('resize', checkMobile)
})

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile)
})

function handleNavClick(link) {
  ui.activeId = link.id
  ui.openFlyout(link.id)
  
  // Auto-close on mobile after selection
  if (isMobile.value) {
    ui.isCollapsed = true
  }
}

// Add hover handling for tooltips (optional now)
const handleItemHover = (id) => {
  // You can still use hover effects if needed
  ui.setHoveredItem(id)
}

const handleItemLeave = () => {
  ui.setHoveredItem(null)
}
</script>

<style scoped>
/* ── BASE SIDEBAR (DESKTOP) ── */
.fluent-sidebar {
  --bg-color: #1c355e;
  --bg-hover: rgba(255, 255, 255, 0.08);
  --bg-active: rgba(255, 255, 255, 0.15);
  --text-primary: #ffffff;
  --text-secondary: rgba(255, 255, 255, 0.7);
  --accent-color: #60cdff;
  --border-color: rgba(255, 255, 255, 0.1);
  
  --width-full: 260px;
  --width-collapsed: 90px; /* Increased to accommodate labels below icons */
  --transition: 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  width: var(--width-full);
  height: 100vh;
  background: var(--bg-color);
  color: var(--text-primary);
  display: flex;
  flex-direction: column;
  transition: width var(--transition), transform var(--transition);
  z-index: 1001;
  position: relative;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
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
  padding: 0 16px;
  gap: 12px;
  border-bottom: 1px solid var(--border-color);
}

.hamburger-toggle {
  background: transparent;
  border: none;
  color: var(--text-primary);
  cursor: pointer;
  width: 38px;
  height: 38px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  flex-shrink: 0;
}

.hamburger-toggle:hover {
  background: var(--bg-hover);
  transform: scale(1.05);
}

.hamburger-toggle:active {
  transform: scale(0.95);
}

.brand-box {
  display: flex;
  align-items: center;
  overflow: hidden;
  animation: slideIn 0.3s ease;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(-10px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.logo-img {
  height: 28px;
  filter: brightness(0) invert(1);
  object-fit: contain;
}

.logo-text {
  font-weight: 700;
  font-size: 1.2rem;
  background: linear-gradient(135deg, #fff 0%, var(--accent-color) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* ── NAVIGATION ── */
.fs-nav {
  flex: 1;
  padding: 16px 8px;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: var(--text-secondary) transparent;
}

.fs-nav::-webkit-scrollbar {
  width: 3px;
}

.fs-nav::-webkit-scrollbar-track {
  background: transparent;
}

.fs-nav::-webkit-scrollbar-thumb {
  background: var(--text-secondary);
  border-radius: 3px;
}

.nav-group {
  margin-bottom: 20px;
}

.group-label {
  padding: 0 12px 8px;
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--text-secondary);
  font-weight: 600;
}

/* Navigation Links */
.nav-link {
  position: relative;
  width: 100%;
  background: transparent;
  border: none;
  color: var(--text-secondary);
  cursor: pointer;
  border-radius: 8px;
  transition: all 0.2s;
  margin-bottom: 4px;
  overflow: visible;
}

/* Different heights for expanded vs collapsed */
.nav-link {
  height: 44px;
}

.is-collapsed-desktop .nav-link {
  height: 70px; /* Taller for icon + label */
}

.link-content {
  display: flex;
  align-items: center;
  padding: 0 12px;
  height: 100%;
  gap: 12px;
}

/* Collapsed layout - column */
.link-content.collapsed {
  flex-direction: column;
  justify-content: center;
  padding: 8px 4px;
  gap: 4px;
}

.icon-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
}

.nav-icon {
  font-size: 1.2rem;
  transition: transform 0.2s;
}

.nav-link:hover .nav-icon {
  transform: scale(1.1);
}

/* Regular label in expanded mode */
.nav-label {
  font-size: 0.9rem;
  font-weight: 500;
  white-space: nowrap;
}

/* Collapsed label below icon */
.nav-label-collapsed {
  font-size: 0.65rem;
  font-weight: 500;
  text-align: center;
  white-space: nowrap;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  padding: 0 2px;
  color: var(--text-secondary);
  transition: color 0.2s;
}

.nav-link:hover .nav-label-collapsed {
  color: var(--text-primary);
}

.nav-link.active .nav-label-collapsed {
  color: var(--text-primary);
}

/* Hover and Active States */
.nav-link:hover {
  background: var(--bg-hover);
  color: var(--text-primary);
}

.nav-link.active {
  background: var(--bg-active);
  color: var(--text-primary);
}

.active-bar {
  position: absolute;
  left: 0;
  top: 8px;
  bottom: 8px;
  width: 3px;
  background: var(--accent-color);
  border-radius: 0 4px 4px 0;
  display: none;
  box-shadow: 0 0 8px var(--accent-color);
}

.active .active-bar {
  display: block;
}

/* Badge for notifications */
.badge {
  position: absolute;
  top: -6px;
  right: -6px;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  background: #ff4d4d;
  color: white;
  font-size: 0.65rem;
  font-weight: 700;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--bg-color);
}

/* Footer */
.fs-footer {
  border-top: 1px solid var(--border-color);
  padding: 12px 8px;
}

.settings-btn {
  margin-bottom: 8px;
}

.is-collapsed-desktop .settings-btn {
  height: 70px;
}

/* Mobile Profile */
.mobile-profile {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: var(--bg-hover);
  border-radius: 10px;
  margin-top: 12px;
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.profile-avatar {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  overflow: hidden;
  border: 2px solid var(--accent-color);
}

.profile-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.profile-info {
  display: flex;
  flex-direction: column;
}

.profile-name {
  font-size: 0.9rem;
  font-weight: 600;
}

.profile-role {
  font-size: 0.75rem;
  color: var(--text-secondary);
}

/* ── MOBILE STYLES ── */
@media (max-width: 768px) {
  .mobile-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(3px);
    z-index: 1000;
    animation: overlayFade 0.3s ease;
  }

  @keyframes overlayFade {
    from { opacity: 0; backdrop-filter: blur(0); }
    to { opacity: 1; backdrop-filter: blur(3px); }
  }

  .fluent-sidebar {
    position: fixed;
    top: 0;
    left: 0;
    width: 280px !important;
    transform: translateX(0);
    box-shadow: 4px 0 20px rgba(0, 0, 0, 0.3);
  }

  .is-hidden-mobile {
    transform: translateX(-100%);
  }

  /* Override collapsed styles for mobile */
  .is-collapsed-desktop {
    width: 280px !important;
  }

  /* Ensure labels are visible on mobile */
  .nav-link {
    height: 52px !important;
  }

  .link-content {
    flex-direction: row !important;
    justify-content: flex-start !important;
    padding: 0 16px !important;
    gap: 12px !important;
  }

  .nav-label-collapsed {
    display: none !important;
  }

  .nav-label {
    display: block !important;
    margin-left: 0 !important;
    font-size: 0.95rem !important;
  }

  .group-label {
    display: block !important;
    padding-left: 16px;
  }

  /* Better touch targets */
  .hamburger-toggle {
    width: 44px;
    height: 44px;
  }

  .badge {
    border-width: 2px;
  }
}

/* Small desktop adjustments */
@media (min-width: 769px) and (max-width: 1024px) {
  .fluent-sidebar:not(.is-collapsed-desktop) {
    --width-full: 240px;
  }
}

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.3s ease;
  max-height: 100px;
}

.slide-up-enter-from,
.slide-up-leave-to {
  opacity: 0;
  max-height: 0;
  transform: translateY(20px);
}

/* Focus styles for accessibility */
.nav-link:focus-visible {
  outline: 2px solid var(--accent-color);
  outline-offset: 2px;
}

.hamburger-toggle:focus-visible {
  outline: 2px solid var(--accent-color);
  outline-offset: 2px;
}
</style>