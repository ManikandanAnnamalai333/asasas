<template>
  <div class="fluent-top-shell">
    <nav class="fluent-topbar" ref="topbarRef">

      <div class="t-left">
        <div class="t-logo">
          <img v-if="ui?.fulllogosvg" :src="ui.fulllogosvg()" alt="Logo" class="logo-img" />
          <div v-else class="logo-placeholder">
            <i class="pi pi-box"></i>
            <span>PORTAL</span>
          </div>
        </div>
      </div>

      <div class="t-mid">
        <div v-for="link in allLinks" :key="link.id" class="t-nav-wrap">
          <button 
            class="t-nav-btn" 
            :class="{ 'is-active': ui.dropId === link.id }"
            @click.stop="toggleDropdown(link.id)"
          >
            <span>{{ link.label }}</span>
            <i class="pi pi-chevron-down t-chev" :class="{ 'rotated': ui.dropId === link.id }"></i>
            <div class="active-indicator"></div>
          </button>
        </div>
      </div>

      <div class="t-right">
        <div class="tool-wrapper">
          <button class="tool-btn" :class="{ 'active': ui.notifOpen }" @click.stop="toggleNotif">
            <i class="pi pi-bell"></i>
            <span v-if="ui.showBadges" class="notif-ping"></span>
          </button>
          <NotificationsPanel :open="ui.notifOpen" @close="ui.notifOpen = false" />
        </div>

        <button class="tool-btn" @click.stop="ui.openSettings()"><i class="pi pi-cog"></i></button>

        <div class="profile-wrapper">
          <div class="t-user" @click.stop="toggleProfile">
            <div class="u-avatar">MK</div>
          </div>
          
          <Transition name="fluent-fade-slide">
            <div v-if="ui.profileOpen" class="profile-panel" @click.stop>
              <div class="profile-header">
                <div class="u-avatar large">MK</div>
                <div class="u-info">
                  <div class="u-name">Manikandan</div>
                  <div class="u-email">manikandan@example.com</div>
                </div>
              </div>
              <div class="profile-actions">
                <button class="p-action-btn"><i class="pi pi-user"></i> My Profile</button>
                <button class="p-action-btn"><i class="pi pi-shield"></i> Account Security</button>
                <div class="p-divider"></div>
                <button class="p-action-btn sign-out"><i class="pi pi-sign-out"></i> Sign Out</button>
              </div>
            </div>
          </Transition>
        </div>
      </div>

      <Transition name="fluent-fade-slide">
        <div v-if="ui.dropId" class="full-width-dropdown" @click.stop>
          <div class="dropdown-container">
            
            <!-- Header with same design as top navbar -->
            <div class="drop-header" :style="{ background: 'rgb(28, 53, 94)' }">
              <div class="pivot-wrapper">
                <button 
                  :class="{ active: filterFlag === 'Entry' }" 
                  @click="filterFlag = 'Entry'"
                  :style="{ color: filterFlag === 'Entry' ? '#fff' : 'rgba(255,255,255,0.7)' }"
                >Entry</button>
                <button 
                  :class="{ active: filterFlag === 'Report' }" 
                  @click="filterFlag = 'Report'"
                  :style="{ color: filterFlag === 'Report' ? '#fff' : 'rgba(255,255,255,0.7)' }"
                >Reports</button>
              </div>
              <div class="inner-search" :style="{ background: 'rgba(255,255,255,0.1)' }">
                <i class="pi pi-search" :style="{ color: 'rgba(255,255,255,0.7)' }"></i>
                <input 
                  v-model="searchQuery" 
                  type="text" 
                  placeholder="Search services..." 
                  :style="{ color: '#fff', placeholder: { color: 'rgba(255,255,255,0.5)' } }"
                />
                <button v-if="searchQuery" class="clear-search" @click="searchQuery = ''">
                  <i class="pi pi-times" :style="{ color: 'rgba(255,255,255,0.7)' }"></i>
                </button>
              </div>
            </div>

            <div class="drop-scroll-area">
              <!-- Favorites Section -->
              <div v-if="favorites.length > 0 && !searchQuery" class="fav-container">
                <div class="sec-label">Favorites</div>
                <div class="items-flex">
                  <div v-for="lnk in favorites" :key="'fav-' + lnk.t" class="drop-tile-wrapper">
                    <a href="#" class="drop-tile fav-tile" :class="getIconColorClass(lnk.t)"
                       @click.prevent="ui.dropId = null">
                      
                      <button class="fav-star is-fav" @click.stop="toggleFavorite(lnk)">
                        <i class="pi pi-star-fill"></i>
                      </button>

                      <div class="tile-icon"><i :class="lnk.i || 'pi pi-file'"></i></div>
                      <span class="tile-label">{{ lnk.t }}</span>
                    </a>
                  </div>
                </div>
                <div class="fav-divider" :style="{ background: 'rgba(28, 53, 94, 0.1)' }"></div>
              </div>

              <!-- Regular Sections -->
              <div v-if="filteredSections.length > 0" class="drop-grid-layout">
                <div v-for="sec in filteredSections" :key="sec.title" class="drop-column">
                  <div class="sec-label">{{ cleanTitle(sec.title) }}</div>
                  <div class="items-flex">
                    <div v-for="lnk in sec.links" :key="lnk.t" class="drop-tile-wrapper">
                      <a href="#" class="drop-tile" :class="getIconColorClass(lnk.t)"
                         @click.prevent="ui.dropId = null">
                        
                        <button class="fav-star" :class="{ 'is-fav': isFavorite(lnk.t) }" @click.stop="toggleFavorite(lnk)">
                          <i :class="isFavorite(lnk.t) ? 'pi pi-star-fill' : 'pi pi-star'"></i>
                        </button>

                        <div class="tile-icon"><i :class="lnk.i || 'pi pi-file'"></i></div>
                        <span class="tile-label">{{ lnk.t }}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Empty State -->
              <div v-if="filteredSections.length === 0 && !(favorites.length > 0 && !searchQuery)" class="empty-state">
                <i class="pi pi-search"></i>
                <p>No results found for "{{ searchQuery }}"</p>
                <button class="reset-btn" @click="searchQuery = ''">Clear search</button>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </nav>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useUIStore } from '@/stores/ui'
import { useNavData } from '@/composables/useNavData'
import NotificationsPanel from '@/components/NotificationsPanel.vue'

const ui = useUIStore()
const { allLinks, findById } = useNavData()

const topbarRef = ref(null)
const filterFlag = ref("Entry")
const searchQuery = ref("")
const favorites = ref([])

const loadFavorites = () => {
  const saved = localStorage.getItem('portal_favs')
  if (saved) favorites.value = JSON.parse(saved)
}

const toggleFavorite = (lnk) => {
  const index = favorites.value.findIndex(f => f.t === lnk.t)
  if (index > -1) favorites.value.splice(index, 1)
  else favorites.value.push({ t: lnk.t, i: lnk.i })
  localStorage.setItem('portal_favs', JSON.stringify(favorites.value))
}

const isFavorite = (label) => favorites.value.some(f => f.t === label)

const toggleDropdown = (id) => {
  if (ui.dropId === id) ui.dropId = null
  else {
    ui.dropId = id; ui.notifOpen = false; ui.profileOpen = false; searchQuery.value = "";
  }
}

const toggleNotif = () => {
  ui.notifOpen = !ui.notifOpen
  if (ui.notifOpen) { ui.dropId = null; ui.profileOpen = false; }
}

const toggleProfile = () => {
  ui.profileOpen = !ui.profileOpen
  if (ui.profileOpen) { ui.dropId = null; ui.notifOpen = false; }
}

const activeLink = computed(() => ui.dropId ? findById(ui.dropId) : null)

const filteredSections = computed(() => {
  if (!activeLink.value) return []
  const query = searchQuery.value.toLowerCase().trim()
  let sections = activeLink.value.sections.filter(sec => 
    sec.title.toLowerCase().includes(filterFlag.value.toLowerCase())
  )
  if (query) {
    sections = sections.map(sec => ({
      ...sec,
      links: sec.links.filter(lnk => lnk.t.toLowerCase().includes(query))
    })).filter(sec => sec.links.length > 0)
  }
  return sections
})

const cleanTitle = (t) => t ? t.replace('Entry', '').replace('Report', '').trim() : ''

const getIconColorClass = (label) => {
  const l = label.toLowerCase();
  if (l.includes('alert') || l.includes('call') || l.includes('holdings')) return 'g-blue';
  if (l.includes('payin') || l.includes('process')) return 'g-orange';
  if (l.includes('cheque') || l.includes('edit') || l.includes('query')) return 'g-green';
  if (l.includes('physical') || l.includes('entry')) return 'g-red';
  if (l.includes('negative')) return 'g-mint';
  return 'g-blue'; 
}

function handleClickOutside(e) {
  if (topbarRef.value && !topbarRef.value.contains(e.target)) { 
    ui.dropId = null; ui.notifOpen = false; ui.profileOpen = false;
  }
}

onMounted(() => {
  loadFavorites()
  document.addEventListener('mousedown', handleClickOutside)
})
onBeforeUnmount(() => document.removeEventListener('mousedown', handleClickOutside))
</script>

<style scoped>
/* 1. TOP NAVBAR (Original) */
.fluent-top-shell { 
  position: sticky; 
  top: 0; 
  z-index: 1000; 
  background: rgb(28, 53, 94); 
  font-family: "Segoe UI", Tahoma, sans-serif; 
}

.fluent-topbar { 
  height: 48px; 
  display: flex; 
  align-items: center; 
  padding: 0 16px; 
  color: #fff; 
}

.logo-img { 
  height: 22px; 
  filter: brightness(0) invert(1); 
}

.t-mid { 
  display: flex; 
  height: 100%; 
  margin-left: 20px; 
  flex: 1; 
  overflow-x: auto; 
  scrollbar-width: none; 
}

.t-nav-btn { 
  height: 100%; 
  padding: 0 15px; 
  background: transparent; 
  border: none; 
  color: rgba(255, 255, 255, 0.7); 
  font-size: 13px; 
  font-weight: 600; 
  display: flex; 
  align-items: center; 
  gap: 6px; 
  cursor: pointer; 
  position: relative; 
  white-space: nowrap; 
}

.t-nav-btn.is-active { 
  color: #fff; 
  background: rgba(255,255,255,0.1); 
}

.active-indicator { 
  position: absolute; 
  bottom: 0; 
  left: 0; 
  right: 0; 
  height: 3px; 
  background: #00baf2; 
  opacity: 0; 
  transition: 0.2s; 
}

.is-active .active-indicator { 
  opacity: 1; 
}

.t-chev { 
  font-size: 8px; 
  transition: 0.3s; 
  opacity: 0.5; 
}

.rotated { 
  transform: rotate(180deg); 
  opacity: 1; 
}

.t-right { 
  display: flex; 
  align-items: center; 
  gap: 4px; 
}

.tool-btn { 
  width: 32px; 
  height: 32px; 
  background: transparent; 
  border: none; 
  color: #fff; 
  cursor: pointer; 
  display: flex; 
  align-items: center; 
  justify-content: center; 
  border-radius: 4px; 
}

.tool-btn:hover {
  background: rgba(255,255,255,0.1);
}

.u-avatar { 
  width: 30px; 
  height: 30px; 
  border-radius: 50%; 
  background: #00baf2; 
  display: flex; 
  align-items: center; 
  justify-content: center; 
  font-size: 11px; 
  font-weight: 700; 
  cursor: pointer; 
}

/* 2. DROPDOWN BOX (Matching Top Navbar) */
.full-width-dropdown { 
  position: absolute; 
  top: 48px; 
  left: 0; 
  width: 100vw; 
  background: #ffffff; 
  color: #333; 
  box-shadow: 0 20px 50px rgba(0,0,0,0.12); 
  border-bottom: 1px solid #eee; 
  z-index: 1000; 
}

.dropdown-container { 
  max-width: 1600px; 
  margin: 0 auto; 
  display: flex; 
  flex-direction: column; 
  max-height: 85vh; 
}

/* Dropdown Header - Matching Top Navbar */
.drop-header { 
  padding: 12px 40px; 
  display: flex; 
  align-items: center; 
  justify-content: space-between; 
  border-bottom: 1px solid rgba(255,255,255,0.1);
}

.pivot-wrapper { 
  display: flex; 
  background: rgba(255,255,255,0.1); 
  padding: 4px; 
  border-radius: 8px; 
}

.pivot-wrapper button { 
  border: none; 
  background: transparent; 
  padding: 6px 16px; 
  cursor: pointer; 
  font-weight: 600; 
  font-size: 12px; 
  color: rgba(255,255,255,0.7); 
  border-radius: 6px; 
  transition: all 0.2s;
}

.pivot-wrapper button.active { 
  background: rgba(255,255,255,0.15) !important; 
  color: #fff !important; 
}

.inner-search { 
  display: flex; 
  align-items: center; 
  background: rgba(255,255,255,0.1); 
  border-radius: 20px; 
  padding: 0 12px; 
  width: 280px; 
  height: 36px;
  transition: all 0.2s;
}

.inner-search:focus-within {
  background: rgba(255,255,255,0.15);
  box-shadow: 0 0 0 2px rgba(255,255,255,0.1);
}

.inner-search input { 
  border: none; 
  background: transparent; 
  padding: 8px; 
  outline: none; 
  width: 100%; 
  font-size: 13px; 
  color: #fff;
}

.inner-search input::placeholder {
  color: rgba(255,255,255,0.5);
}

.inner-search i {
  color: rgba(255,255,255,0.7);
  font-size: 14px;
}

.clear-search {
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.clear-search:hover i {
  color: #fff;
}

.drop-scroll-area { 
  flex: 1; 
  overflow-y: auto; 
  padding: 24px 40px 40px; 
  background: #ffffff;
}

/* Section Label */
.sec-label { 
  font-size: 11px; 
  font-weight: 700; 
  color: #64748b; 
  margin-bottom: 16px; 
  text-transform: uppercase; 
  letter-spacing: 0.5px;
}

/* Items Grid */
.items-flex { 
  display: grid; 
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); 
  gap: 12px; 
}

/* Card Design */
.drop-tile-wrapper {
  position: relative;
}

.drop-tile {
  background: #ffffff;
  border-radius: 16px;
  border: 1px solid #e9eef2;
  padding: 16px !important;
  text-decoration: none;
  position: relative;
  display: flex;
  flex-direction: column;
  transition: all 0.25s ease;
  box-shadow: 0 2px 8px rgba(0,0,0,0.02);
  overflow: hidden;
  cursor: pointer;
}

.drop-tile:hover {
  transform: translateY(-3px);
  border-color: var(--accent);
  box-shadow: 0 12px 24px rgba(0,0,0,0.08);
}

/* Icon Box */
.tile-icon {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: var(--bg);
  color: var(--accent);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
  transition: all 0.3s;
}

.drop-tile:hover .tile-icon {
  transform: scale(1.05) rotate(5deg);
}

.tile-icon i { 
  font-size: 18px; 
}

/* Label */
.tile-label {
  font-size: 13px;
  font-weight: 600;
  color: #1e293b;
  line-height: 1.4;
  max-width: 100%;
  word-break: break-word;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Colored Bottom Bar */
.drop-tile::after {
  content: '';
  position: absolute;
  bottom: 0; 
  left: 0; 
  right: 0;
  height: 4px;
  background: var(--accent);
  border-radius: 0 0 16px 16px;
  transition: height 0.2s;
}

.drop-tile:hover::after {
  height: 6px;
}

/* Diagonal Fold Effect */
.drop-tile::before {
  content: '';
  position: absolute;
  bottom: 4px;
  right: 0;
  width: 30px;
  height: 30px;
  background: var(--bg);
  clip-path: polygon(100% 0, 0 100%, 100% 100%);
  opacity: 0.5;
  pointer-events: none;
  transition: opacity 0.2s;
}

.drop-tile:hover::before {
  opacity: 0.8;
}

/* Star Icon */
.fav-star {
  position: absolute; 
  top: 10px; 
  right: 10px;
  background: none; 
  border: none; 
  color: #e2e8f0; 
  cursor: pointer; 
  font-size: 14px; 
  z-index: 5;
  transition: all 0.2s;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
}

.fav-star:hover {
  transform: scale(1.1);
  background: #fef3c7;
  color: #f59e0b;
}

.fav-star.is-fav { 
  color: #f59e0b; 
}

/* Favorites Section */
.fav-container {
  margin-bottom: 24px;
}

.fav-divider {
  height: 1px;
  background: #e9eef2;
  margin: 24px 0 8px;
}

/* Empty State */
.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #64748b;
}

.empty-state i {
  font-size: 48px;
  opacity: 0.3;
  margin-bottom: 16px;
}

.empty-state p {
  font-size: 14px;
  margin-bottom: 20px;
}

.reset-btn {
  padding: 8px 16px;
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
  border-radius: 30px;
  color: #475569;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.reset-btn:hover {
  background: #e2e8f0;
  border-color: #cbd5e1;
}

/* Color Themes */
.g-blue   { --accent: #3b82f6; --bg: #eef2ff; }
.g-green  { --accent: #10b981; --bg: #e6f7f0; }
.g-orange { --accent: #f97316; --bg: #fff4e6; }
.g-red    { --accent: #ef4444; --bg: #fee9e9; }
.g-mint   { --accent: #06b6d4; --bg: #e6f9fc; }

/* Profile Panel */
.profile-panel { 
  position: absolute; 
  top: 45px; 
  right: 0; 
  width: 280px; 
  background: #ffffff; 
  border: 1px solid #e9eef2; 
  border-radius: 12px; 
  box-shadow: 0 20px 40px rgba(0,0,0,0.12); 
  z-index: 1100; 
  padding: 16px; 
}

.profile-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e9eef2;
  margin-bottom: 12px;
}

.u-avatar.large {
  width: 48px;
  height: 48px;
  font-size: 16px;
}

.u-info {
  flex: 1;
}

.u-name {
  font-weight: 600;
  color: #1e293b;
  font-size: 14px;
  margin-bottom: 4px;
}

.u-email {
  font-size: 12px;
  color: #64748b;
}

.profile-actions {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.p-action-btn {
  padding: 10px 12px;
  background: transparent;
  border: none;
  border-radius: 8px;
  color: #1e293b;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: all 0.2s;
  width: 100%;
  text-align: left;
}

.p-action-btn:hover {
  background: #f8fafc;
}

.p-action-btn.sign-out {
  color: #ef4444;
}

.p-action-btn.sign-out:hover {
  background: #fee9e9;
}

.p-divider {
  height: 1px;
  background: #e9eef2;
  margin: 8px 0;
}

/* Transitions */
.fluent-fade-slide-enter-active,
.fluent-fade-slide-leave-active { 
  transition: all 0.25s ease; 
}

.fluent-fade-slide-enter-from,
.fluent-fade-slide-leave-to { 
  opacity: 0; 
  transform: translateY(-10px); 
}

/* Responsive */
@media (max-width: 1024px) {
  .drop-header {
    padding: 12px 20px;
  }
  
  .inner-search {
    width: 220px;
  }
}

@media (max-width: 768px) {
  .drop-header {
    flex-direction: column;
    gap: 12px;
    align-items: flex-start;
  }
  
  .inner-search {
    width: 100%;
  }
  
  .items-flex { 
    grid-template-columns: repeat(2, 1fr); 
    gap: 10px; 
  }
  
  .drop-scroll-area {
    padding: 20px;
  }
  
  .drop-tile { 
    padding: 14px !important; 
  }
  
  .tile-icon {
    width: 36px;
    height: 36px;
    margin-bottom: 12px;
  }
  
  .tile-icon i {
    font-size: 16px;
  }
  
  .tile-label {
    font-size: 12px;
  }
  
  .fav-star {
    top: 8px;
    right: 8px;
    width: 24px;
    height: 24px;
  }
}
</style>