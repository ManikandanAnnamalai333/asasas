<template>
  <Transition name="ms-flyout">
    <div 
      v-if="ui?.flyoutId && activeFlyout" 
      class="ms-container" 
      :style="flyoutStyle"
    >
      <div class="ms-mica-layer"></div>

      <!-- HEADER -->
      <header class="ms-header">
        <div class="ms-top-nav">
          <button class="ms-close-btn" @click="ui.flyoutId = null">
            <i class="pi pi-chevron-left"></i>
            <span>Back</span>
          </button>
          <div class="ms-title-stack">
            <!-- <span class="ms-subtitle">Resource Explorer</span> -->
            <h1 class="ms-main-title">{{ activeFlyout.label }}</h1>
          </div>
        </div>

        <div class="ms-actions">
          <div class="ms-search-pill">
            <i class="pi pi-search"></i>
            <input v-model="searchQuery" placeholder="Search resources..." />
          </div>
          <div class="ms-filter-toggle">
            <button :class="{ active: filterFlag === 'Entry' }" @click="filterFlag = 'Entry'">Entry</button>
            <button :class="{ active: filterFlag === 'Report' }" @click="filterFlag = 'Report'">Reports</button>
          </div>
        </div>
      </header>

      <main class="ms-content">
        <!-- 1. FAVORITES SECTION (Pinned) -->
        <section v-if="favoriteLinks.length > 0" class="ms-section favorites">
          <div class="ms-section-tag">
            <i class="pi pi-star-fill"></i> Pinned Resources
          </div>
          <div class="ms-grid pinned">
            <div
              v-for="lnk in favoriteLinks"
              :key="'fav-' + lnk.t"
              class="ms-card pinned-card"
              :class="getTheme(lnk.t)"
            >
              <router-link :to="lnk.path || '/'" class="ms-card-link">
                <div class="ms-icon-circle">
                  <i :class="lnk.i || 'pi pi-file'"></i>
                </div>
                <span class="ms-card-name">{{ lnk.t }}</span>
              </router-link>
              <button class="ms-star active" @click="toggleFavorite(lnk)">
                <i class="pi pi-star-fill"></i>
              </button>
            </div>
          </div>
        </section>

        <!-- 2. MAIN SECTIONS -->
        <div v-for="sec in filteredSections" :key="sec.title" class="ms-section">
          <div class="ms-section-header">
            <span class="ms-label">{{ cleanTitle(sec.title) }}</span>
            <div class="ms-divider"></div>
          </div>
          
          <div class="ms-grid">
            <div
              v-for="lnk in sec.links"
              :key="lnk.t"
              class="ms-card standard-card"
              :class="getTheme(lnk.t)"
            >
              <router-link :to="lnk.path || '/'" class="ms-card-link" @click="ui.flyoutId = null">
                <div class="ms-icon-square">
                  <i :class="lnk.i || 'pi pi-file'"></i>
                </div>
                <div class="ms-text-group">
                  <span class="ms-card-name">{{ lnk.t }}</span>                   
                </div>
              </router-link>
              
              <button 
                class="ms-star" 
                :class="{ active: isFavorite(lnk.t) }"
                @click="toggleFavorite(lnk)"
              >
                <i :class="isFavorite(lnk.t) ? 'pi pi-star-fill' : 'pi pi-star'"></i>
              </button>
            </div>
          </div>
        </div>
      </main>      
    </div>
  </Transition>
</template>

<script setup>
import { computed, ref, onMounted } from 'vue'
import { useUIStore } from '@/stores/ui'
import { useNavData } from '@/composables/useNavData'

const ui = useUIStore()
const { findById } = useNavData()
const filterFlag = ref('Entry')
const searchQuery = ref('')
const favorites = ref([]) // Stores the title or ID of favorited items

// Load favorites from localStorage
onMounted(() => {
  const saved = localStorage.getItem('ms-favorites')
  if (saved) favorites.value = JSON.parse(saved)
})

const activeFlyout = computed(() => ui?.flyoutId ? findById(ui.flyoutId) : null)

const isFavorite = (title) => favorites.value.some(f => f.t === title)

const toggleFavorite = (lnk) => {
  if (isFavorite(lnk.t)) {
    favorites.value = favorites.value.filter(f => f.t !== lnk.t)
  } else {
    favorites.value.push(lnk)
  }
  localStorage.setItem('ms-favorites', JSON.stringify(favorites.value))
}

const favoriteLinks = computed(() => {
  return favorites.value.filter(f => {
    // Only show favorites belonging to the current category and filter flag
    const inCurrentFlyout = activeFlyout.value?.sections.some(sec => 
      sec.links.some(l => l.t === f.t) && sec.title.includes(filterFlag.value)
    )
    return inCurrentFlyout;
  })
})

const filteredSections = computed(() => {
  if (!activeFlyout.value) return []
  const query = searchQuery.value.toLowerCase().trim()
  let sections = activeFlyout.value.sections.filter(sec => 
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

const getTheme = (label) => {
  const l = label.toLowerCase();
  if (l.includes('equity') || l.includes('fixed')) return 'theme-emerald';
  if (l.includes('mf') || l.includes('open')) return 'theme-ocean';
  if (l.includes('ipo') || l.includes('insur')) return 'theme-ruby';
  if (l.includes('nps') || l.includes('bond')) return 'theme-amber';
  return 'theme-amethyst'; 
}

const flyoutStyle = computed(() => {
  const sidebarWidth = ui?.isCollapsed ? 68 : 260;
  if (window.innerWidth <= 768) return { left: 0, width: '100%' };
  return { left: `${sidebarWidth}px`, width: `calc(100vw - ${sidebarWidth}px)` }
})
</script>

<style scoped>
/* 1. MICA EFFECT CONTAINER */
.ms-container {
  position: fixed; top: 0; bottom: 0; z-index: 1000;
  background: rgba(243, 243, 243, 0.94);
  backdrop-filter: blur(40px) saturate(180%);
  display: flex; flex-direction: column;
  box-shadow: 20px 0 60px rgba(0,0,0,0.15);
  font-family: 'Segoe UI Variable Text', system-ui, sans-serif;
  overflow: hidden;
}

.ms-mica-layer {
  position: absolute; inset: 0; pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  opacity: 0.04;
}

/* 2. HEADER & TOOLBAR */
.ms-header { padding: 30px 40px; z-index: 2; border-bottom: 1px solid rgba(0,0,0,0.05); }
.ms-top-nav { display: flex; align-items: center; gap: 20px; margin-bottom: 25px; }

.ms-close-btn { 
  background: #fff; border: 1px solid rgba(0,0,0,0.08); padding: 8px 16px; 
  border-radius: 20px; cursor: pointer; display: flex; align-items: center; gap: 8px;
  font-weight: 600; color: #444; transition: 0.2s;
}
.ms-close-btn:hover { background: #f0f0f0; transform: translateX(-3px); }

.ms-title-stack { display: flex; flex-direction: column; }
.ms-subtitle { font-size: 11px; font-weight: 700; color: #0067c0; text-transform: uppercase; letter-spacing: 1px; }
.ms-main-title { font-size: 28px; font-weight: 800; color: #1a1a1a; margin: 0; }

.ms-actions { display: flex; align-items: center; gap: 15px; }

.ms-search-pill { 
  flex: 1; display: flex; align-items: center; background: #fff; 
  padding: 0 16px; border-radius: 25px; border: 1px solid rgba(0,0,0,0.1);
  height: 44px; transition: 0.3s;
}
.ms-search-pill:focus-within { border-color: #0067c0; box-shadow: 0 0 0 4px rgba(0, 103, 192, 0.1); }
.ms-search-pill input { border: none; outline: none; width: 100%; margin-left: 10px; font-size: 14px; }

.ms-filter-toggle { display: flex; background: rgba(0,0,0,0.05); padding: 4px; border-radius: 12px; }
.ms-filter-toggle button { 
  border: none; background: transparent; padding: 8px 20px; border-radius: 8px;
  cursor: pointer; font-size: 13px; font-weight: 600; color: #666; transition: 0.2s;
}
.ms-filter-toggle button.active { background: #fff; color: #000; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }

/* 3. PINNED SECTION (The "Special" Part) */
.ms-content { flex: 1; overflow-y: auto; padding: 20px 40px 100px; z-index: 1; }
.ms-section { margin-bottom: 40px; }

.ms-section-tag { 
  display: inline-flex; align-items: center; gap: 8px; background: #000; color: #fff;
  padding: 4px 12px; border-radius: 15px; font-size: 11px; font-weight: 700; margin-bottom: 15px;
}

.ms-grid.pinned { grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 15px; }

.pinned-card {
  height: 120px; flex-direction: column !important; justify-content: center !important;
  text-align: center; border: 1px solid rgba(255,255,255,0.4);
  background: rgba(255,255,255,0.7) !important;
}

/* 4. MAIN GRID CARDS */
.ms-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 12px; }

.ms-card {
  position: relative; border-radius: 16px; transition: 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
  background: #fff; display: flex; align-items: center; border: 1px solid rgba(0,0,0,0.03);
}

.ms-card-link { 
  flex: 1; display: flex; align-items: center; padding: 20px; 
  text-decoration: none; color: inherit; gap: 16px;
}

.ms-icon-square, .ms-icon-circle {
  width: 50px; height: 50px; display: flex; align-items: center; justify-content: center;
  font-size: 20px; transition: 0.3s;
}
.ms-icon-square { border-radius: 12px; }
.ms-icon-circle { border-radius: 50%; margin-bottom: 8px; }

.ms-card-name { font-weight: 700; font-size: 15px; display: block; }
.ms-card-desc { font-size: 12px; color: #777; transition: 0.3s; }

.ms-star { 
  border: none; background: transparent; padding: 20px; cursor: pointer; 
  color: #ccc; font-size: 14px; transition: 0.3s; z-index: 5;
}
.ms-star:hover { transform: scale(1.2); color: #f1c40f; }
.ms-star.active { color: #f1c40f; }

/* 5. COLOR THEMES (Vibrant Combinations) */

/* Emerald */
.theme-emerald .ms-icon-square, .theme-emerald .ms-icon-circle { background: linear-gradient(135deg, #00b09b, #96c93d); color: #fff; }
.theme-emerald:hover { background: linear-gradient(135deg, #00b09b, #96c93d); color: #fff; }

/* Ocean */
.theme-ocean .ms-icon-square, .theme-ocean .ms-icon-circle { background: linear-gradient(135deg, #2193b0, #6dd5ed); color: #fff; }
.theme-ocean:hover { background: linear-gradient(135deg, #2193b0, #6dd5ed); color: #fff; }

/* Ruby */
.theme-ruby .ms-icon-square, .theme-ruby .ms-icon-circle { background: linear-gradient(135deg, #ee0979, #ff6a00); color: #fff; }
.theme-ruby:hover { background: linear-gradient(135deg, #ee0979, #ff6a00); color: #fff; }

/* Amethyst */
.theme-amethyst .ms-icon-square, .theme-amethyst .ms-icon-circle { background: linear-gradient(135deg, #8e44ad, #c39bd3); color: #fff; }
.theme-amethyst:hover { background: linear-gradient(135deg, #8e44ad, #c39bd3); color: #fff; }

/* Amber */
.theme-amber .ms-icon-square, .theme-amber .ms-icon-circle { background: linear-gradient(135deg, #f39c12, #f1c40f); color: #fff; }
.theme-amber:hover { background: linear-gradient(135deg, #f39c12, #f1c40f); color: #fff; }

/* UNIVERSAL HOVER STYLES */
.ms-card:hover { transform: translateY(-4px); box-shadow: 0 12px 24px rgba(0,0,0,0.1); }
.ms-card:hover .ms-card-desc, .ms-card:hover .ms-star { color: rgba(255,255,255,0.8); }
.ms-card:hover .ms-icon-square, .ms-card:hover .ms-icon-circle { background: #fff !important; color: #1a1a1a !important; }

/* TRANSITION */
.ms-flyout-enter-active, .ms-flyout-leave-active { transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1); }
.ms-flyout-enter-from { transform: translateX(-100%); opacity: 0; }
.ms-flyout-leave-to { transform: translateX(-50%); opacity: 0; }

@media (max-width: 768px) {
  .ms-header { padding: 20px; }
  .ms-content { padding: 15px; }
  .ms-grid { grid-template-columns: 1fr; }
}
</style>