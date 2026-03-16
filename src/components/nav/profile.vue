<template>
  <div class="pf-container" :class="{ 'is-editing': editMode }">
    
    <div class="pf-hero">
      <div class="hero-bg" :style="coverStyle"></div>
      <div class="hero-overlay"></div>
      
      <div class="identity-card">
        <div class="avatar-group">
          <div class="avatar-ring" :style="avatarStyle">
            <div class="avatar-inner">
              <img v-if="user.image" :src="user.image" alt="avatar">
              <span v-else>{{ initials }}</span>
            </div>
          </div>
          <div class="status-badge" :title="user.status">{{ user.status === 'Active' ? '●' : '○' }}</div>
        </div>

        <div class="id-details">
          <div class="name-row">
            <h1>{{ user.name }}</h1>
            <span class="verified-icon" title="Verified Employee">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="var(--accent)"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            </span>
          </div>
          <p class="role-text">{{ user.role }} • {{ user.department }}</p>
        </div>

        <div class="id-actions">
          <button class="btn-icon" @click="ui.openSettings()" title="Settings"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></button>
          <button class="btn-primary" @click="editMode = !editMode">
            {{ editMode ? 'Save' : 'Edit' }}
          </button>
        </div>
      </div>
    </div>

    <div class="pf-grid">
      
      <div class="grid-col main-info">
        <div class="glass-tile">
          <h4 class="tile-label">Contact Metrics</h4>
          <div class="data-row" v-for="f in personalFields" :key="f.key">
            <span class="d-label">{{ f.label }}</span>
            <input v-if="editMode" v-model="user[f.key]" class="d-input">
            <span v-else class="d-value">{{ user[f.key] }}</span>
          </div>
        </div>

        <div class="glass-tile dual">
          <div>
            <h4 class="tile-label">Joined</h4>
            <p class="big-val">{{ user.joined }}</p>
          </div>
          <div class="stat-circle" :style="{ '--p': 85 }">
            <span class="p-text">85%</span>
          </div>
        </div>
      </div>

      <div class="grid-col work-info">
        <div class="glass-tile">
          <h4 class="tile-label">Infrastructure</h4>
          <div class="quick-stats">
            <div class="q-item">
              <span class="q-icon">🏢</span>
              <div class="q-text"><span>Dept</span><b>{{ user.department }}</b></div>
            </div>
            <div class="q-item">
              <span class="q-icon">💻</span>
              <div class="q-text"><span>Status</span><b>Remote</b></div>
            </div>
          </div>
        </div>

        <div class="glass-tile actions">
          <h4 class="tile-label">Quick Actions</h4>
          <div class="action-grid">
            <button class="a-btn" @click="logout"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg> Sign Out</button>
            <button class="a-btn secondary">Security Logs</button>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useUIStore } from '@/stores/ui'

const ui = useUIStore()
const editMode = ref(false)

const user = ref({
  name: 'Manikandan A',
  email: 'manikandan@example.com',
  role: 'Frontend Developer',
  department: 'Information Technology',
  phone: '+91 6384802042',
  joined: 'Jan 2023',
  image: '',
  status: 'Active'
})

const initials = computed(() => user.value.name.split(' ').map(n => n[0]).join(''))

const personalFields = [
  { key: 'email', label: 'Email' },
  { key: 'phone', label: 'Mobile' }
]

const coverStyle = computed(() => ({
  background: ui.isDark 
    ? `linear-gradient(220deg, var(--accent) 0%, #0f172a 100%)`
    : `linear-gradient(220deg, var(--accent) 0%, #f1f5f9 100%)`
}))

const avatarStyle = computed(() => ({
  background: `linear-gradient(135deg, var(--accent), var(--accent-dark))`
}))

function logout() { alert('Terminating session...') }
</script>

<style scoped>
.pf-container {
  max-width: 1000px; margin: 0 auto; padding: 20px;
  font-family: 'Inter', system-ui, sans-serif;
}

/* ── Hero Section ── */
.pf-hero {
  position: relative; height: 260px; margin-bottom: 80px;
}
.hero-bg {
  height: 100%; border-radius: 24px; transition: 0.3s;
}
.hero-overlay {
  position: absolute; inset: 0; background: url('https://www.transparenttextures.com/patterns/carbon-fibre.png');
  opacity: 0.05; border-radius: 24px;
}

/* ── Identity Card (The Advanced "Floating" look) ── */
.identity-card {
  position: absolute; bottom: -60px; left: 40px; right: 40px;
  background: var(--surface-glass, rgba(255,255,255,0.8));
  backdrop-filter: blur(20px); border: 1px solid var(--border);
  border-radius: 24px; padding: 20px 30px;
  display: flex; align-items: center; gap: 24px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
}
.sp-dark .identity-card { --surface-glass: rgba(30, 41, 59, 0.8); }

.avatar-group { position: relative; }
.avatar-ring {
  width: 84px; height: 84px; border-radius: 22px; padding: 3px;
}
.avatar-inner {
  width: 100%; height: 100%; background: #fff; border-radius: 19px;
  display: flex; align-items: center; justify-content: center;
  font-weight: 800; font-size: 24px; color: var(--accent); overflow: hidden;
}
.status-badge {
  position: absolute; bottom: -5px; right: -5px; 
  background: var(--green, #22c55e); color: white;
  width: 22px; height: 22px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  border: 4px solid var(--surface-glass); font-size: 8px;
}

.id-details { flex: 1; }
.name-row { display: flex; align-items: center; gap: 8px; }
.name-row h1 { font-size: 22px; font-weight: 800; margin: 0; }
.role-text { font-size: 13px; color: var(--text-muted); margin: 4px 0 0; font-weight: 500; }

.id-actions { display: flex; gap: 10px; }
.btn-icon {
  width: 40px; height: 40px; border-radius: 12px; border: 1px solid var(--border);
  background: transparent; color: var(--text); cursor: pointer;
}
.btn-primary {
  padding: 0 24px; height: 40px; border-radius: 12px; border: none;
  background: var(--accent); color: white; font-weight: 700; cursor: pointer;
}

/* ── Grid Layout ── */
.pf-grid {
  display: grid; grid-template-columns: 1.2fr 1fr; gap: 20px;
}

.glass-tile {
  background: var(--surface); border: 1px solid var(--border);
  border-radius: 20px; padding: 20px; margin-bottom: 20px;
}
.tile-label { font-size: 10px; text-transform: uppercase; letter-spacing: 1px; color: var(--text-muted); margin-bottom: 16px; }

/* ── Data Rows ── */
.data-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid var(--border-soft, #f1f5f9); }
.sp-dark .data-row { --border-soft: #1e293b; }
.data-row:last-child { border-bottom: none; }
.d-label { font-size: 13px; color: var(--text-muted); }
.d-value { font-size: 13px; font-weight: 700; }
.d-input { border: 1px solid var(--accent); border-radius: 4px; padding: 2px 8px; font-size: 12px; width: 60%; }

/* ── Circle Stat ── */
.glass-tile.dual { display: flex; justify-content: space-between; align-items: center; }
.big-val { font-size: 20px; font-weight: 800; margin: 4px 0 0; }
.stat-circle {
  width: 50px; height: 50px; border-radius: 50%;
  background: conic-gradient(var(--accent) calc(var(--p) * 1%), var(--border) 0);
  display: flex; align-items: center; justify-content: center; position: relative;
}
.stat-circle::after { content: ''; position: absolute; inset: 6px; background: var(--surface); border-radius: 50%; }
.p-text { position: relative; z-index: 1; font-size: 10px; font-weight: 800; }

/* ── Quick Stats ── */
.quick-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.q-item { display: flex; align-items: center; gap: 10px; background: var(--surface2, #f8fafc); padding: 12px; border-radius: 14px; }
.sp-dark .q-item { --surface2: #1e293b; }
.q-icon { font-size: 18px; }
.q-text span { display: block; font-size: 10px; color: var(--text-muted); }
.q-text b { font-size: 12px; }

.action-grid { display: flex; gap: 10px; }
.a-btn {
  flex: 1; height: 44px; border-radius: 12px; border: none;
  background: var(--red-soft, rgba(239, 68, 68, 0.1)); color: #ef4444;
  font-weight: 700; font-size: 12px; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px;
}
.a-btn.secondary { background: var(--surface2); color: var(--text-muted); }

@media (max-width: 768px) {
  .pf-grid { grid-template-columns: 1fr; }
  .identity-card { flex-direction: column; text-align: center; bottom: -100px; left: 20px; right: 20px; }
  .pf-hero { margin-bottom: 120px; }
}
</style>