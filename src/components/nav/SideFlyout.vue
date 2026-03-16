<template>
  <Transition name="flyout-slide">
    <div
      v-if="ui?.flyoutId && activeFlyout"
      class="flyout-root"
      :class="{ 'dark': isDark, 'mobile-view': isMobile }"
      :style="flyoutStyle"
    >
      <!-- ─── HEADER ─────────────────────────────────────────── -->
      <header class="flyout-header">
        <div class="header-bg">
          <div class="bg-orb orb-1"></div>
          <div class="bg-orb orb-2"></div>
          <div class="bg-orb orb-3"></div>
        </div>

        <div class="header-content">
          <!-- Desktop Header -->
          <template v-if="!isMobile">
            <div class="header-nav">
              <button class="nav-btn back" @click="ui.flyoutId = null">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 12H5M12 19l-7-7 7-7"/>
                </svg>
                <span>Back</span>
              </button>

              <div class="nav-brand">
                <span class="brand-badge">
                  <span class="badge-dot"></span>
                  {{ activeFlyout.label }}
                </span>
                <h1 class="brand-title">{{ activeFlyout.desc || 'Resource Center' }}</h1>
              </div>

              <div class="nav-actions">
                <button class="nav-btn theme" @click="toggleTheme">
                  <svg v-if="isDark" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="5"/>
                    <path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
                  </svg>
                  <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
                  </svg>
                </button>
              </div>
            </div>

            <div class="header-search">
              <div class="search-wrapper">
                <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="11" cy="11" r="8"/>
                  <path d="m21 21-4.35-4.35"/>
                </svg>
                <input
                  v-model="searchQuery"
                  type="text"
                  placeholder="Search resources..."
                  class="search-input"
                />
                <button v-if="searchQuery" class="search-clear" @click="searchQuery = ''">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M18 6L6 18M6 6l12 12"/>
                  </svg>
                </button>
                <kbd class="search-hint">⌘K</kbd>
              </div>
            </div>

            <div class="header-tabs">
              <button
                v-for="tab in filterTabs"
                :key="tab.value"
                class="tab-btn"
                :class="{ active: filterFlag === tab.value }"
                @click="filterFlag = tab.value"
              >
                <component :is="tab.icon" class="tab-icon" />
                <span class="tab-label">{{ tab.label }}</span>
                <span class="tab-count">{{ getCountByType(tab.value) }}</span>
                <span class="tab-indicator" v-if="filterFlag === tab.value"></span>
              </button>
            </div>
          </template>

          <!-- Mobile Header -->
          <template v-else>
            <div class="mobile-top-bar">
              <button class="mobile-icon-btn back" @click="ui.flyoutId = null">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M19 12H5M12 19l-7-7 7-7"/>
                </svg>
              </button>

              <div class="mobile-title">
                <span class="mobile-badge">{{ activeFlyout.label }}</span>
              </div>

              <div class="mobile-actions">
                <button class="mobile-icon-btn" @click="toggleTheme">
                  <svg v-if="isDark" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="5"/>
                    <path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
                  </svg>
                  <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
                  </svg>
                </button>
              </div>
            </div>

            <div class="mobile-search-section">
              <button 
                class="mobile-search-toggle" 
                @click="showMobileSearch = !showMobileSearch"
                :class="{ active: showMobileSearch }"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="11" cy="11" r="8"/>
                  <path d="m21 21-4.35-4.35"/>
                </svg>
                <span v-if="!showMobileSearch">Search</span>
              </button>

              <Transition name="slide-down">
                <div v-if="showMobileSearch" class="mobile-search-expanded">
                  <div class="search-wrapper">
                    <svg class="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <circle cx="11" cy="11" r="8"/>
                      <path d="m21 21-4.35-4.35"/>
                    </svg>
                    <input
                      v-model="searchQuery"
                      type="text"
                      placeholder="Search resources..."
                      class="search-input"
                    />
                    <button v-if="searchQuery" class="search-clear" @click="searchQuery = ''">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M18 6L6 18M6 6l12 12"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </Transition>
            </div>

            <div class="mobile-tabs">
              <button
                v-for="tab in filterTabs"
                :key="tab.value"
                class="mobile-tab"
                :class="{ active: filterFlag === tab.value }"
                @click="filterFlag = tab.value"
              >
                <component :is="tab.icon" class="tab-icon" />
                <span class="mobile-tab-label">{{ tab.label }}</span>
                <span class="mobile-tab-count">{{ getCountByType(tab.value) }}</span>
              </button>
            </div>
          </template>
        </div>
      </header>

      <!-- ─── MAIN CONTENT ───────────────────────────────────── -->
      <main class="flyout-main">
        <!-- Desktop View Controls -->
        <template v-if="!isMobile">
          <div class="view-controls">
            <div class="view-mode">
              <button 
                class="mode-btn" 
                :class="{ active: viewMode === 'grid' }"
                @click="viewMode = 'grid'"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="3" width="7" height="7" rx="1"/>
                  <rect x="14" y="3" width="7" height="7" rx="1"/>
                  <rect x="3" y="14" width="7" height="7" rx="1"/>
                  <rect x="14" y="14" width="7" height="7" rx="1"/>
                </svg>
                <span>Grid</span>
              </button>
              <button 
                class="mode-btn" 
                :class="{ active: viewMode === 'list' }"
                @click="viewMode = 'list'"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" stroke-linecap="round"/>
                </svg>
                <span>List</span>
              </button>
            </div>
            <span class="view-stats">{{ totalItems }} items total</span>
          </div>
        </template>

        <!-- Mobile View Controls -->
        <template v-else>
          <div class="mobile-view-controls">
            <button 
              class="mobile-view-btn" 
              :class="{ active: viewMode === 'grid' }"
              @click="viewMode = 'grid'"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="7" height="7" rx="1"/>
                <rect x="14" y="3" width="7" height="7" rx="1"/>
                <rect x="3" y="14" width="7" height="7" rx="1"/>
                <rect x="14" y="14" width="7" height="7" rx="1"/>
              </svg>
            </button>
            <button 
              class="mobile-view-btn" 
              :class="{ active: viewMode === 'list' }"
              @click="viewMode = 'list'"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" stroke-linecap="round"/>
              </svg>
            </button>
            <span class="mobile-stats">{{ totalItems }} items</span>
          </div>
        </template>

        <!-- Favourites Section -->
        <section v-if="favoriteLinks.length > 0" class="content-section">
          <div class="section-header">
            <div class="header-left">
              <div class="header-icon favourite">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <div class="header-text">
                <h2>Favourites</h2>
                <p>Your pinned resources</p>
              </div>
            </div>
            <div class="header-count">
              <span>{{ favoriteLinks.length }}</span>
            </div>
          </div>

          <div class="cards-container" :class="{ 'list-view': viewMode === 'list', 'mobile-cards': isMobile }">
            <div
              v-for="lnk in favoriteLinks"
              :key="'fav-' + lnk.t"
              class="resource-card favourite"
              :class="{ 'mobile-card': isMobile }"
              @click="navigateTo(lnk)"
            >
              <div class="card-inner" :class="{ 'mobile-card-inner': isMobile }">
                <div class="card-icon" :class="[getTheme(lnk.t), { 'mobile-card-icon': isMobile }]">
                  <i :class="lnk.i"></i>
                </div>
                
                <div class="card-details" :class="{ 'mobile-card-details': isMobile }">
                  <h3 class="card-title" :class="{ 'mobile-card-title': isMobile }">{{ isMobile ? truncate(lnk.t, 20) : lnk.t }}</h3>
                  <div class="card-meta" :class="{ 'mobile-card-meta': isMobile }">
                    <span class="meta-path" v-if="!isMobile">{{ getPathPreview(lnk.path) }}</span>
                    <span class="meta-badge" :class="getTypeClass(lnk)">{{ getType(lnk) }}</span>
                  </div>
                </div>

                <div class="card-actions">
                  <button 
                    class="action-btn favourite active"
                    :class="{ 'mobile-fav-btn': isMobile }"
                    @click.stop="toggleFavorite(lnk)"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Reports Section -->
        <section v-if="shouldShowReports" class="content-section">
          <div class="section-header">
            <div class="header-left">
              <div class="header-icon reports">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M18 20V10M12 20V4M6 20v-6"/>
                </svg>
              </div>
              <div class="header-text">
                <h2>Reports</h2>
                <p>Analytics & insights</p>
              </div>
            </div>
            <div class="header-count">
              <span>{{ filteredReports.length }}</span>
            </div>
          </div>

          <div class="cards-container" :class="{ 'list-view': viewMode === 'list', 'mobile-cards': isMobile }">
            <div
              v-for="lnk in filteredReports"
              :key="lnk.t"
              class="resource-card"
              :class="{ 'mobile-card': isMobile }"
              @click="navigateTo(lnk)"
            >
              <div class="card-inner" :class="{ 'mobile-card-inner': isMobile }">
                <div class="card-icon" :class="[getTheme(lnk.t), { 'mobile-card-icon': isMobile }]">
                  <i :class="lnk.i"></i>
                </div>
                
                <div class="card-details" :class="{ 'mobile-card-details': isMobile }">
                  <h3 class="card-title" :class="{ 'mobile-card-title': isMobile }">{{ isMobile ? truncate(lnk.t, 20) : lnk.t }}</h3>
                  <div class="card-meta" :class="{ 'mobile-card-meta': isMobile }">
                    <span class="meta-path" v-if="!isMobile">{{ getPathPreview(lnk.path) }}</span>
                    <span class="meta-badge" :class="getTypeClass(lnk)">{{ getType(lnk) }}</span>
                  </div>
                </div>

                <div class="card-actions">
                  <button 
                    class="action-btn favourite"
                    :class="{ active: isFavorite(lnk.t), 'mobile-fav-btn': isMobile }"
                    @click.stop="toggleFavorite(lnk)"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" :fill="isFavorite(lnk.t) ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Entries Section -->
        <section v-if="shouldShowEntries" class="content-section">
          <div class="section-header">
            <div class="header-left">
              <div class="header-icon entries">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                  <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
              </div>
              <div class="header-text">
                <h2>Entries</h2>
                <p>Data entry & forms</p>
              </div>
            </div>
            <div class="header-count">
              <span>{{ filteredEntries.length }}</span>
            </div>
          </div>

          <div class="cards-container" :class="{ 'list-view': viewMode === 'list', 'mobile-cards': isMobile }">
            <div
              v-for="lnk in filteredEntries"
              :key="lnk.t"
              class="resource-card"
              :class="{ 'mobile-card': isMobile }"
              @click="navigateTo(lnk)"
            >
              <div class="card-inner" :class="{ 'mobile-card-inner': isMobile }">
                <div class="card-icon" :class="[getTheme(lnk.t), { 'mobile-card-icon': isMobile }]">
                  <i :class="lnk.i"></i>
                </div>
                
                <div class="card-details" :class="{ 'mobile-card-details': isMobile }">
                  <h3 class="card-title" :class="{ 'mobile-card-title': isMobile }">{{ isMobile ? truncate(lnk.t, 20) : lnk.t }}</h3>
                  <div class="card-meta" :class="{ 'mobile-card-meta': isMobile }">
                    <span class="meta-path" v-if="!isMobile">{{ getPathPreview(lnk.path) }}</span>
                    <span class="meta-badge" :class="getTypeClass(lnk)">{{ getType(lnk) }}</span>
                  </div>
                </div>

                <div class="card-actions">
                  <button 
                    class="action-btn favourite"
                    :class="{ active: isFavorite(lnk.t), 'mobile-fav-btn': isMobile }"
                    @click.stop="toggleFavorite(lnk)"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" :fill="isFavorite(lnk.t) ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Empty State -->
        <div v-if="showEmptyState" class="empty-container" :class="{ 'mobile-empty': isMobile }">
          <div class="empty-illustration">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.35-4.35"/>
            </svg>
          </div>
          <h3>No resources found</h3>
          <p>Try adjusting your search or filter</p>
          <button class="empty-reset" :class="{ 'mobile-reset': isMobile }" @click="resetFilters">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
              <path d="M3 3v5h5"/>
            </svg>
            Clear filters
          </button>
        </div>
      </main>
    </div>
  </Transition>
</template>

<script setup>
import { computed, ref, onMounted, onUnmounted, watch } from 'vue'
import { useUIStore } from '@/stores/ui'
import { useNavData } from '@/composables/useNavData'
import { useRouter } from 'vue-router'

const router = useRouter()
const ui = useUIStore()
const { findById } = useNavData()

// State
const filterFlag = ref('All')
const searchQuery = ref('')
const viewMode = ref('grid')
const favorites = ref([])
const isDark = ref(false)
const isMobile = ref(false)
const showMobileSearch = ref(false)

// Filter tabs
const filterTabs = [
  { 
    value: 'All', 
    label: 'All', 
    icon: { template: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>` }
  },
  { 
    value: 'Report', 
    label: 'Reports', 
    icon: { template: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>` }
  },
  { 
    value: 'Entry', 
    label: 'Entries', 
    icon: { template: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>` }
  }
]

// Check mobile on mount and resize
const checkMobile = () => {
  isMobile.value = window.innerWidth <= 768
}

onMounted(() => {
  checkMobile()
  window.addEventListener('resize', checkMobile)
  
  // Load favorites
  const saved = localStorage.getItem('flyout-favorites')
  if (saved) {
    try {
      favorites.value = JSON.parse(saved)
    } catch {
      favorites.value = []
    }
  }
  
  // Load theme
  const theme = localStorage.getItem('flyout-theme')
  if (theme) isDark.value = theme === 'dark'
})

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile)
})

// Save favorites
watch(favorites, (val) => {
  localStorage.setItem('flyout-favorites', JSON.stringify(val))
}, { deep: true })

// Save theme
watch(isDark, (val) => {
  localStorage.setItem('flyout-theme', val ? 'dark' : 'light')
})

// Computed
const activeFlyout = computed(() => ui?.flyoutId ? findById(ui.flyoutId) : null)

const allLinks = computed(() => {
  if (!activeFlyout.value) return []
  return activeFlyout.value.sections.flatMap(sec => sec.links)
})

const totalItems = computed(() => allLinks.value.length)

// Favorite functions
const isFavorite = (title) => {
  return favorites.value.some(f => f.t === title)
}

const toggleFavorite = (lnk) => {
  const index = favorites.value.findIndex(f => f.t === lnk.t)
  if (index === -1) {
    favorites.value.push(lnk)
  } else {
    favorites.value.splice(index, 1)
  }
}

const favoriteLinks = computed(() => {
  return favorites.value.filter(f => 
    allLinks.value.some(l => l.t === f.t)
  )
})

// Filter links by type
const getLinksByType = (type) => {
  if (!activeFlyout.value) return []
  
  return activeFlyout.value.sections
    .filter(sec => sec.title.toLowerCase() === type.toLowerCase())
    .flatMap(sec => sec.links)
}

// Apply search filter
const filterBySearch = (links) => {
  if (!searchQuery.value) return links
  const query = searchQuery.value.toLowerCase()
  return links.filter(lnk => lnk.t.toLowerCase().includes(query))
}

// Filtered lists
const filteredReports = computed(() => {
  const reports = getLinksByType('Report')
  const filtered = filterBySearch(reports)
  return filtered.filter(lnk => !isFavorite(lnk.t))
})

const filteredEntries = computed(() => {
  const entries = getLinksByType('Entry')
  const filtered = filterBySearch(entries)
  return filtered.filter(lnk => !isFavorite(lnk.t))
})

// Section visibility based on active tab
const shouldShowReports = computed(() => {
  if (filterFlag.value === 'All') return filteredReports.value.length > 0
  if (filterFlag.value === 'Report') return filteredReports.value.length > 0
  return false
})

const shouldShowEntries = computed(() => {
  if (filterFlag.value === 'All') return filteredEntries.value.length > 0
  if (filterFlag.value === 'Entry') return filteredEntries.value.length > 0
  return false
})

// Counts
const reportsCount = computed(() => filteredReports.value.length)
const entriesCount = computed(() => filteredEntries.value.length)

const getCountByType = (type) => {
  if (type === 'All') return totalItems.value
  if (type === 'Report') return reportsCount.value
  if (type === 'Entry') return entriesCount.value
  return 0
}

const showEmptyState = computed(() => {
  return favoriteLinks.value.length === 0 && 
         filteredReports.value.length === 0 && 
         filteredEntries.value.length === 0
})

// Helper functions
const getTheme = (label) => {
  const l = (label || '').toLowerCase()
  if (l.includes('equity') || l.includes('fixed')) return 'emerald'
  if (l.includes('mf') || l.includes('mutual')) return 'ocean'
  if (l.includes('ipo') || l.includes('insurance')) return 'ruby'
  if (l.includes('nps') || l.includes('bond')) return 'amber'
  return 'violet'
}

const getType = (lnk) => {
  if (lnk.path?.includes('/Report/')) return 'Report'
  if (lnk.path?.includes('/Entry/')) return 'Entry'
  
  const title = lnk.t.toLowerCase()
  if (title.includes('report') || title.includes('summary')) return 'Report'
  if (title.includes('entry') || title.includes('form')) return 'Entry'
  return 'Tool'
}

const getTypeClass = (lnk) => {
  const type = getType(lnk)
  return {
    'Report': 'type-report',
    'Entry': 'type-entry',
    'Tool': 'type-tool'
  }[type]
}

const getPathPreview = (path) => {
  if (!path) return 'Quick access'
  const parts = path.split('/').filter(p => p)
  if (parts.length <= 2) return 'Quick access'
  return parts.slice(0, -1).join(' / ')
}

const truncate = (str, len) => {
  if (!str) return ''
  return str.length > len ? str.substring(0, len) + '...' : str
}

const navigateTo = (lnk) => {
  if (lnk.path) {
    router.push(lnk.path)
    ui.flyoutId = null
  }
}

const toggleTheme = () => {
  isDark.value = !isDark.value
}

const resetFilters = () => {
  searchQuery.value = ''
  filterFlag.value = 'All'
  showMobileSearch.value = false
}

const flyoutStyle = computed(() => {
  const sidebarWidth = ui?.isCollapsed ? 70 : 260
  if (isMobile.value) {
    return { left: 0, width: '100%' }
  }
  return { left: `${sidebarWidth}px`, width: `calc(100vw - ${sidebarWidth}px)` }
})
</script>

<style scoped>
/* ===== VARIABLES ===== */
.flyout-root {
  --primary: #4361ee;
  --primary-dark: #3651d3;
  --primary-light: #e2e8ff;
  --favourite: #f59e0b;
  --favourite-light: #fef3c7;
  --reports: #0ea5e9;
  --reports-light: #e0f2fe;
  --entries: #10b981;
  --entries-light: #d1fae5;
  
  /* Light theme */
  --bg-surface: #ffffff;
  --bg-secondary: #f8fafc;
  --bg-tertiary: #f1f5f9;
  --text-primary: #0f172a;
  --text-secondary: #334155;
  --text-tertiary: #64748b;
  --border-light: #e2e8f0;
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
  --shadow-md: 0 4px 6px -1px rgba(0,0,0,0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0,0,0,0.1);
  
  position: fixed;
  top: 0;
  bottom: 0;
  z-index: 1000;
  background: var(--bg-secondary);
  display: flex;
  flex-direction: column;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  overflow: hidden;
}

/* Dark theme */
.flyout-root.dark {
  --bg-surface: #1e293b;
  --bg-secondary: #0f172a;
  --bg-tertiary: #334155;
  --text-primary: #f1f5f9;
  --text-secondary: #cbd5e1;
  --text-tertiary: #94a3b8;
  --border-light: #334155;
  --primary-light: #2d3a5e;
  --favourite-light: #2d1f0c;
  --reports-light: #0c1f2d;
  --entries-light: #0c2d1f;
}

/* ===== HEADER ===== */
.flyout-header {
  position: relative;
  background: linear-gradient(135deg, #0b1120 0%, #1a1f3c 100%);
  color: white;
  overflow: hidden;
}

.header-bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.bg-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.3;
  animation: orbFloat 20s ease-in-out infinite alternate;
}

.orb-1 {
  width: 400px;
  height: 400px;
  background: #4361ee;
  top: -200px;
  left: -100px;
  animation-delay: 0s;
}

.orb-2 {
  width: 300px;
  height: 300px;
  background: #a855f7;
  bottom: -150px;
  right: 10%;
  animation-delay: -5s;
}

.orb-3 {
  width: 250px;
  height: 250px;
  background: #22d3ee;
  top: 20%;
  right: 20%;
  animation-delay: -10s;
}

@keyframes orbFloat {
  from { transform: translate(0, 0) scale(1); }
  to { transform: translate(40px, 30px) scale(1.1); }
}

.header-content {
  position: relative;
  padding: 24px 32px 16px;
  z-index: 2;
}

/* Desktop Header */
.header-nav {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
}

.nav-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.15);
  border-radius: 40px;
  color: white;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.nav-btn.back:hover {
  background: rgba(255,255,255,0.15);
  transform: translateX(-4px);
}

.nav-btn.theme {
  width: 40px;
  height: 40px;
  padding: 0;
  justify-content: center;
}

.nav-btn.theme:hover {
  background: rgba(255,255,255,0.15);
  transform: rotate(15deg);
}

.nav-brand {
  flex: 1;
}

.brand-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  background: rgba(255,255,255,0.1);
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: 40px;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.3px;
  margin-bottom: 8px;
}

.badge-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #4ade80;
  box-shadow: 0 0 8px #4ade80;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.brand-title {
  font-size: 1.8rem;
  font-weight: 700;
  margin: 0;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

/* Desktop Search */
.header-search {
  margin-bottom: 20px;
}

.search-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.15);
  border-radius: 60px;
  padding: 0 16px;
  height: 48px;
  transition: all 0.2s;
}

.search-wrapper:focus-within {
  background: rgba(255,255,255,0.12);
  border-color: rgba(255,255,255,0.3);
  box-shadow: 0 0 0 4px rgba(255,255,255,0.05);
  transform: scale(1.02);
}

.search-icon {
  color: rgba(255,255,255,0.6);
  margin-right: 12px;
}

.search-input {
  flex: 1;
  background: none;
  border: none;
  color: white;
  font-size: 0.95rem;
  outline: none;
  padding: 0;
}

.search-input::placeholder {
  color: rgba(255,255,255,0.4);
}

.search-clear {
  width: 28px;
  height: 28px;
  border: none;
  background: rgba(255,255,255,0.15);
  border-radius: 50%;
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 8px;
  transition: all 0.2s;
}

.search-clear:hover {
  background: rgba(255,255,255,0.25);
  transform: scale(1.1) rotate(90deg);
}

.search-hint {
  padding: 4px 8px;
  background: rgba(255,255,255,0.1);
  border-radius: 6px;
  font-size: 0.7rem;
  font-weight: 600;
  color: rgba(255,255,255,0.7);
}

/* Desktop Tabs */
.header-tabs {
  display: flex;
  gap: 8px;
}

.tab-btn {
  flex: 1;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 16px;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 40px;
  color: rgba(255,255,255,0.8);
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
  overflow: hidden;
}

.tab-btn:hover {
  background: rgba(255,255,255,0.1);
  transform: translateY(-2px);
}

.tab-btn.active {
  background: white;
  color: var(--primary);
  border-color: transparent;
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
  transform: scale(1.02);
}

.tab-icon {
  opacity: 0.8;
  transition: transform 0.3s;
}

.tab-btn:hover .tab-icon {
  transform: rotate(5deg) scale(1.1);
}

.tab-btn.active .tab-icon {
  opacity: 1;
}

.tab-count {
  padding: 2px 8px;
  background: rgba(0,0,0,0.2);
  border-radius: 30px;
  font-size: 0.7rem;
  font-weight: 600;
  transition: all 0.3s;
}

.tab-btn.active .tab-count {
  background: var(--primary-light);
  animation: countPop 0.3s ease;
}

@keyframes countPop {
  0% { transform: scale(1); }
  50% { transform: scale(1.2); }
  100% { transform: scale(1); }
}

.tab-indicator {
  position: absolute;
  bottom: -1px;
  left: 20%;
  right: 20%;
  height: 2px;
  background: white;
  border-radius: 2px;
  animation: slideIn 0.3s ease;
}

@keyframes slideIn {
  from { transform: scaleX(0); opacity: 0; }
  to { transform: scaleX(1); opacity: 1; }
}

/* ===== MOBILE STYLES ===== */
.flyout-root.mobile-view .header-content {
  padding: 12px 16px;
}

/* Mobile Top Bar */
.mobile-top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.mobile-icon-btn {
  width: 40px;
  height: 40px;
  border: none;
  background: rgba(255,255,255,0.1);
  border-radius: 12px;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}

.mobile-icon-btn:active {
  background: rgba(255,255,255,0.2);
  transform: scale(0.95);
}

.mobile-title {
  flex: 1;
  text-align: center;
}

.mobile-badge {
  font-size: 0.9rem;
  font-weight: 600;
  color: white;
  background: rgba(255,255,255,0.1);
  padding: 4px 12px;
  border-radius: 30px;
}

.mobile-actions {
  display: flex;
  gap: 8px;
}

/* Mobile Search */
.mobile-search-section {
  margin-bottom: 12px;
}

.mobile-search-toggle {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.15);
  border-radius: 30px;
  color: rgba(255,255,255,0.8);
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.2s;
}

.mobile-search-toggle.active {
  background: rgba(255,255,255,0.15);
  border-color: rgba(255,255,255,0.3);
}

.mobile-search-expanded {
  margin-top: 8px;
}

.mobile-search-expanded .search-wrapper {
  display: flex;
  align-items: center;
  background: rgba(255,255,255,0.1);
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: 30px;
  padding: 0 12px;
  height: 44px;
}

.mobile-search-expanded .search-icon {
  color: rgba(255,255,255,0.6);
  margin-right: 8px;
}

.mobile-search-expanded .search-input {
  flex: 1;
  background: none;
  border: none;
  color: white;
  font-size: 0.9rem;
  outline: none;
}

.mobile-search-expanded .search-input::placeholder {
  color: rgba(255,255,255,0.4);
}

.mobile-search-expanded .search-clear {
  width: 28px;
  height: 28px;
  border: none;
  background: rgba(255,255,255,0.15);
  border-radius: 50%;
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Mobile Tabs */
.mobile-tabs {
  display: flex;
  gap: 4px;
  background: rgba(255,255,255,0.08);
  padding: 4px;
  border-radius: 30px;
}

.mobile-tab {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 8px 4px;
  border: none;
  background: transparent;
  border-radius: 26px;
  color: rgba(255,255,255,0.7);
  font-size: 0.75rem;
  cursor: pointer;
  transition: all 0.2s;
}

.mobile-tab.active {
  background: white;
  color: var(--primary);
  box-shadow: 0 2px 8px rgba(0,0,0,0.2);
}

.mobile-tab-count {
  padding: 2px 6px;
  background: rgba(0,0,0,0.2);
  border-radius: 20px;
  font-size: 0.65rem;
  font-weight: 600;
}

.mobile-tab.active .mobile-tab-count {
  background: var(--primary-light);
}

/* ===== MAIN CONTENT ===== */
.flyout-main {
  flex: 1;
  overflow-y: auto;
  padding: 24px 32px;
  background: var(--bg-secondary);
  scroll-behavior: smooth;
}

.flyout-main::-webkit-scrollbar {
  width: 6px;
}

.flyout-main::-webkit-scrollbar-track {
  background: transparent;
}

.flyout-main::-webkit-scrollbar-thumb {
  background: var(--border-light);
  border-radius: 99px;
}

/* Desktop View Controls */
.view-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28px;
}

.view-mode {
  display: flex;
  gap: 4px;
  background: var(--bg-tertiary);
  padding: 4px;
  border-radius: 12px;
}

.mode-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 16px;
  border: none;
  background: transparent;
  border-radius: 8px;
  color: var(--text-tertiary);
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.mode-btn.active {
  background: var(--bg-surface);
  color: var(--primary);
  box-shadow: var(--shadow-sm);
  animation: modePop 0.2s ease;
}

@keyframes modePop {
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
}

.view-stats {
  font-size: 0.8rem;
  color: var(--text-tertiary);
}

/* Mobile View Controls */
.mobile-view-controls {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;
  background: var(--bg-tertiary);
  padding: 4px;
  border-radius: 30px;
  width: fit-content;
}

.mobile-view-btn {
  width: 40px;
  height: 40px;
  border: none;
  background: transparent;
  border-radius: 20px;
  color: var(--text-tertiary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.mobile-view-btn.active {
  background: var(--bg-surface);
  color: var(--primary);
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.mobile-stats {
  margin-left: auto;
  font-size: 0.8rem;
  color: var(--text-tertiary);
  padding: 0 8px;
}

/* Content Sections */
.content-section {
  margin-bottom: 36px;
  animation: sectionFade 0.4s ease;
}

@keyframes sectionFade {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  padding: 0 4px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 14px;
}

.header-icon {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  animation: iconPulse 3s infinite;
}

@keyframes iconPulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

.header-icon.favourite {
  background: linear-gradient(135deg, #f59e0b, #fbbf24);
  box-shadow: 0 8px 16px rgba(245,158,11,0.25);
}

.header-icon.reports {
  background: linear-gradient(135deg, #0ea5e9, #38bdf8);
  box-shadow: 0 8px 16px rgba(14,165,233,0.25);
}

.header-icon.entries {
  background: linear-gradient(135deg, #10b981, #34d399);
  box-shadow: 0 8px 16px rgba(16,185,129,0.25);
}

.header-text h2 {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0 0 4px;
}

.header-text p {
  font-size: 0.8rem;
  color: var(--text-tertiary);
  margin: 0;
}

.header-count {
  width: 40px;
  height: 40px;
  background: var(--bg-surface);
  border: 1px solid var(--border-light);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--text-primary);
  animation: countPulse 2s infinite;
}

@keyframes countPulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

/* Cards Container */
.cards-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 12px;
}

.cards-container.list-view {
  grid-template-columns: 1fr;
}

/* Resource Cards */
.resource-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-light);
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  overflow: hidden;
  animation: cardAppear 0.4s ease;
}

@keyframes cardAppear {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.resource-card.favourite {
  background: linear-gradient(135deg, var(--bg-surface), var(--favourite-light));
  border-color: #fde68a;
}

.dark .resource-card.favourite {
  background: linear-gradient(135deg, #1e293b, #2d1f0c);
  border-color: #92400e;
}

.resource-card:hover {
  transform: translateY(-4px) scale(1.02);
  border-color: var(--primary);
  box-shadow: var(--shadow-lg);
}

.card-inner {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px;
  position: relative;
}

.card-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.2rem;
  flex-shrink: 0;
  position: relative;
  overflow: hidden;
  transition: transform 0.3s;
}

.resource-card:hover .card-icon {
  transform: rotate(5deg) scale(1.1);
}

.card-icon::after {
  content: '';
  position: absolute;
  inset: 0;
  background: inherit;
  filter: blur(10px);
  opacity: 0.5;
  transform: translateY(4px) scale(0.95);
  z-index: -1;
  transition: all 0.3s;
}

.resource-card:hover .card-icon::after {
  transform: translateY(8px) scale(1.1);
  opacity: 0.7;
}

.card-icon.emerald { background: linear-gradient(135deg, #10b981, #34d399); }
.card-icon.ocean { background: linear-gradient(135deg, #0ea5e9, #38bdf8); }
.card-icon.ruby { background: linear-gradient(135deg, #ef4444, #f87171); }
.card-icon.violet { background: linear-gradient(135deg, #8b5cf6, #a78bfa); }
.card-icon.amber { background: linear-gradient(135deg, #f59e0b, #fbbf24); }

.card-details {
  flex: 1;
  min-width: 0;
}

.card-title {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 6px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 0.3s;
}

.resource-card:hover .card-title {
  color: var(--primary);
}

.card-meta {
  display: flex;
  align-items: center;
  gap: 8px;
}

.meta-path {
  font-size: 0.7rem;
  color: var(--text-tertiary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex: 1;
}

.meta-badge {
  padding: 2px 8px;
  border-radius: 30px;
  font-size: 0.6rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.3px;
  white-space: nowrap;
  transition: all 0.3s;
}

.resource-card:hover .meta-badge {
  transform: scale(1.05);
}

.meta-badge.type-report {
  background: var(--reports-light);
  color: #0369a1;
}

.meta-badge.type-entry {
  background: var(--entries-light);
  color: #065f46;
}

.meta-badge.type-tool {
  background: var(--bg-tertiary);
  color: var(--text-tertiary);
}

.dark .meta-badge.type-report {
  color: #7dd3fc;
}

.dark .meta-badge.type-entry {
  color: #6ee7b7;
}

.card-actions {
  display: flex;
  align-items: center;
}

.action-btn {
  width: 36px;
  height: 36px;
  border: none;
  background: transparent;
  border-radius: 10px;
  color: var(--text-tertiary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.action-btn.favourite {
  animation: starPulse 2s infinite;
}

@keyframes starPulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.1); }
}

.action-btn.favourite:hover {
  color: var(--favourite);
  background: var(--favourite-light) !important;
  transform: scale(1.15) rotate(5deg);
}

.action-btn.favourite.active {
  color: var(--favourite);
  animation: starActive 0.3s ease;
}

@keyframes starActive {
  0% { transform: scale(1); }
  50% { transform: scale(1.3); }
  100% { transform: scale(1); }
}

.dark .action-btn.favourite:hover,
.dark .action-btn.favourite.active {
  background: rgba(245,158,11,0.15) !important;
}

/* Mobile Cards */
.mobile-cards {
  display: grid;
  gap: 8px;
}

.mobile-cards:not(.list-view) {
  grid-template-columns: repeat(2, 1fr);
}

.mobile-card {
  border-radius: 12px;
}

.mobile-card .card-inner {
  padding: 10px;
  gap: 8px;
}

.mobile-card-icon {
  width: 36px;
  height: 36px;
  font-size: 1rem;
}

.mobile-card-details {
  min-width: 0;
}

.mobile-card-title {
  font-size: 0.8rem;
  margin-bottom: 2px;
}

.mobile-card-meta {
  gap: 4px;
}

.mobile-fav-btn {
  width: 32px;
  height: 32px;
}

/* Empty State */
.empty-container {
  text-align: center;
  padding: 80px 32px;
  background: var(--bg-surface);
  border-radius: 24px;
  border: 2px dashed var(--border-light);
  animation: emptyAppear 0.5s ease;
}

@keyframes emptyAppear {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}

.empty-illustration {
  width: 120px;
  height: 120px;
  margin: 0 auto 24px;
  background: var(--bg-tertiary);
  border-radius: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-tertiary);
  animation: emptyFloat 3s infinite;
}

@keyframes emptyFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.empty-container h3 {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0 0 8px;
}

.empty-container p {
  font-size: 0.9rem;
  color: var(--text-tertiary);
  margin: 0 0 28px;
  max-width: 400px;
  margin-left: auto;
  margin-right: auto;
}

.empty-reset {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  background: var(--primary);
  border: none;
  border-radius: 40px;
  color: white;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 8px 16px rgba(67,97,238,0.25);
}

.empty-reset:hover {
  background: var(--primary-dark);
  transform: translateY(-3px) scale(1.05);
  box-shadow: 0 12px 24px rgba(67,97,238,0.35);
}

/* Mobile Empty */
.mobile-empty {
  padding: 40px 20px;
}

.mobile-empty .empty-illustration {
  width: 80px;
  height: 80px;
}

.mobile-empty h3 {
  font-size: 1rem;
}

.mobile-empty p {
  font-size: 0.8rem;
  margin-bottom: 20px;
}

.mobile-reset {
  padding: 10px 20px;
  font-size: 0.8rem;
}

/* Transitions */
.flyout-slide-enter-active,
.flyout-slide-leave-active {
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.flyout-slide-enter-from,
.flyout-slide-leave-to {
  transform: translateX(-100%);
}

.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.2s ease;
  max-height: 60px;
}

.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  max-height: 0;
  transform: translateY(-10px);
}

/* Responsive */
@media (max-width: 768px) {
  .flyout-main {
    padding: 16px;
  }
  
  .section-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
  
  .header-left {
    width: 100%;
  }
  
  .header-count {
    align-self: flex-end;
  }
}
</style>