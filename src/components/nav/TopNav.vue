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
            
            <div class="drop-header">
              <div class="pivot-wrapper">
                <button :class="{ active: filterFlag === 'Entry' }" @click="filterFlag = 'Entry'">Entry</button>
                <button :class="{ active: filterFlag === 'Report' }" @click="filterFlag = 'Report'">Reports</button>
              </div>
              <div class="inner-search">
                <i class="pi pi-search"></i>
                <input v-model="searchQuery" type="text" placeholder="Search services..." />
                <button v-if="searchQuery" class="clear-search" @click="searchQuery = ''"><i class="pi pi-times"></i></button>
              </div>
            </div>

            <div class="drop-scroll-area">
              
              <div v-if="favorites.length > 0 && !searchQuery" class="fav-container">
                <div class="sec-label">Favorites</div>
                <div class="items-flex">
                  <a v-for="lnk in favorites" :key="'fav-' + lnk.t" href="#" 
                     class="drop-tile fav-tile" :class="getIconColorClass(lnk.t)"
                     @click.prevent="ui.dropId = null">
                    
                    <button class="fav-star is-fav" @click.stop="toggleFavorite(lnk)">
                      <i class="pi pi-star-fill"></i>
                    </button>

                    <div class="tile-icon"><i :class="lnk.i || 'pi pi-file'"></i></div>
                    <span class="tile-label">{{ lnk.t }}</span>
                  </a>
                </div>
                <div class="fav-divider"></div>
              </div>

              <div v-if="filteredSections.length > 0" class="drop-grid-layout">
                <div v-for="sec in filteredSections" :key="sec.title" class="drop-column">
                  <div class="sec-label">{{ cleanTitle(sec.title) }}</div>
                  <div class="items-flex">
                    <a v-for="lnk in sec.links" :key="lnk.t" href="#" 
                       class="drop-tile" :class="getIconColorClass(lnk.t)"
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
.fluent-top-shell { position: sticky; top: 0; z-index: 1000; background: rgb(28, 53, 94); font-family: "Segoe UI", Tahoma, sans-serif; }
.fluent-topbar { height: 48px; display: flex; align-items: center; padding: 0 16px; color: #fff; }
.logo-img { height: 22px; filter: brightness(0) invert(1); }
.t-mid { display: flex; height: 100%; margin-left: 20px; flex: 1; overflow-x: auto; scrollbar-width: none; }
.t-nav-btn { height: 100%; padding: 0 15px; background: transparent; border: none; color: rgba(255, 255, 255, 0.7); font-size: 13px; font-weight: 600; display: flex; align-items: center; gap: 6px; cursor: pointer; position: relative; white-space: nowrap; }
.t-nav-btn.is-active { color: #fff; background: rgba(255,255,255,0.1); }
.active-indicator { position: absolute; bottom: 0; left: 0; right: 0; height: 3px; background: #00baf2; opacity: 0; transition: 0.2s; }
.is-active .active-indicator { opacity: 1; }
.t-chev { font-size: 8px; transition: 0.3s; opacity: 0.5; }
.rotated { transform: rotate(180deg); opacity: 1; }
.t-right { display: flex; align-items: center; gap: 4px; }
.tool-btn { width: 32px; height: 32px; background: transparent; border: none; color: #fff; cursor: pointer; display: flex; align-items: center; justify-content: center; border-radius: 4px; }
.u-avatar { width: 30px; height: 30px; border-radius: 50%; background: #00baf2; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; cursor: pointer; }

/* 2. DROPDOWN BOX (Original) */
.full-width-dropdown { position: absolute; top: 48px; left: 0; width: 100vw; background: #ffffff; color: #333; box-shadow: 0 20px 50px rgba(0,0,0,0.12); border-bottom: 1px solid #eee; z-index: 1000; }
.dropdown-container { max-width: 1600px; margin: 0 auto; display: flex; flex-direction: column; max-height: 85vh; }
.drop-header { padding: 18px 40px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #f5f5f5; }
.pivot-wrapper { display: flex; background: #f0f2f5; padding: 4px; border-radius: 12px; }
.pivot-wrapper button { border: none; background: transparent; padding: 8px 15px; cursor: pointer; font-weight: 700; font-size: 12px; color: #7a869a; border-radius: 8px; }
.pivot-wrapper button.active { background: #fff !important; color: #111 !important; box-shadow: 0 4px 10px rgba(0,0,0,0.1); }
.inner-search { display: flex; align-items: center; background: #f4f5f7; border-radius: 10px; padding: 0 12px; width: 320px; }
.inner-search input { border: none; background: transparent; padding: 10px; outline: none; width: 100%; font-size: 13px; }
.drop-scroll-area { flex: 1; overflow-y: auto; padding: 30px 40px 50px; }
.sec-label { font-size: 12px; font-weight: 800; color: #94a3b8; margin-bottom: 20px; text-transform: uppercase; }
.items-flex { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 20px; }

/* 3. UPDATED CARD DESIGN (MATCHING YOUR IMAGE) */
.drop-tile {
  background: #ffffff;
  border-radius: 18px;
  border: 1px solid #f0f2f5;
  height: 130px;
  padding: 24px !important;
  text-decoration: none;
  position: relative;
  display: flex;
  flex-direction: column;
  transition: all 0.25s ease;
  box-shadow: 0 4px 12px rgba(0,0,0,0.03);
  overflow: hidden;
}

/* Rounded Soft Icon Box */
.tile-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: var(--bg);
  color: var(--accent);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 18px;
}
.tile-icon i { font-size: 20px; }

/* Bold Black Text */
.tile-label {
  font-size: 13.5px;
  font-weight: 700;
  color: #1a202c;
  line-height: 1.4;
  max-width: 90%;
}

/* Thick Colored Bottom Bar */
.drop-tile::after {
  content: '';
  position: absolute;
  bottom: 0; left: 0; right: 0;
  height: 7px;
  background: var(--accent);
  border-radius: 0 0 18px 18px;
}

/* Diagonal Fold Effect (Bottom Right) */
.drop-tile::before {
  content: '';
  position: absolute;
  bottom: 7px; /* Sits exactly on top of the bar */
  right: 0;
  width: 40px;
  height: 40px;
  background: var(--bg);
  clip-path: polygon(100% 0, 0 100%, 100% 100%);
  opacity: 0.7;
  pointer-events: none;
}

/* Hover State */
.drop-tile:hover {
  transform: translateY(-5px);
  border-color: var(--accent);
  box-shadow: 0 12px 25px rgba(0,0,0,0.08);
}

/* Star Icon Style */
.fav-star {
  position: absolute; top: 14px; right: 14px;
  background: none; border: none; color: #e2e8f0; 
  cursor: pointer; font-size: 15px; z-index: 5;
}
.fav-star.is-fav { color: #f59e0b; }

/* 4. DYNAMIC COLORS (MATCHING YOUR IMAGE) */
.g-blue   { --accent: #4483f3; --bg: #eef4ff; }
.g-green  { --accent: #00b69b; --bg: #e6f9f6; }
.g-orange { --accent: #ffa000; --bg: #fff8e6; }
.g-red    { --accent: #ee5d50; --bg: #fdefee; }
.g-mint   { --accent: #00d2df; --bg: #e6fbfc; }
.g-grey   { --accent: #8e99ab; --bg: #f4f6f9; }

/* Profile & Transitions (Original) */
.profile-panel { position: absolute; top: 45px; right: 0; width: 280px; background: #ffffff; border: 1px solid #ddd; border-radius: 12px; box-shadow: 0 8px 30px rgba(0,0,0,0.15); z-index: 1100; padding: 20px; }
.fluent-fade-slide-enter-active { transition: all 0.3s ease; }
.fluent-fade-slide-enter-from { opacity: 0; transform: translateY(-10px); }

@media (max-width: 768px) {
  .items-flex { grid-template-columns: repeat(2, 1fr); gap: 12px; }
  .drop-tile { height: 130px; padding: 16px !important; }
}
</style>