<script setup lang="ts">
import { ref, computed, onUnmounted } from 'vue'
import { TEMPLE_TOUR_STOPS } from '@/data/museumData'
import type { ConceptVariant, PhotoFilterMode, TempleTourStop } from '@/types/museum'

const props = defineProps<{
  variant: ConceptVariant
  filterMode: PhotoFilterMode
}>()

interface MapNode {
  id: string
  x: number
  y: number
  labelX: number
  labelY: number
  shortName: string
  legDistance: string
}

// Stylized coordinates on a 640x360 SVG map of Zaporizhzhia & Eparchy
const MAP_NODES: MapNode[] = [
  { id: 'tour-pokrovsky', x: 185, y: 125, labelX: 185, labelY: 102, shortName: '1. Покровский собор', legDistance: 'Старт • Соборная пл.' },
  { id: 'tour-standrew', x: 295, y: 155, labelX: 295, labelY: 132, shortName: '2. Андреевский собор', legDistance: '8 км • Шевченковский р-н' },
  { id: 'tour-stnicholas', x: 105, y: 185, labelX: 105, labelY: 215, shortName: '3. Николаевский м-рь', legDistance: '14 км • Верхняя Хортица' },
  { id: 'tour-elisabeth', x: 385, y: 215, labelX: 385, labelY: 192, shortName: '4. Елисаветинский м-рь', legDistance: '30 км • пгт Камышеваха' },
  { id: 'tour-alexandro-nevsky', x: 485, y: 280, labelX: 465, labelY: 257, shortName: '5. Александро-Невский', legDistance: '115 км • г. Мелитополь' },
  { id: 'tour-savvinsky', x: 560, y: 310, labelX: 545, labelY: 340, shortName: '6. Саввинский м-рь', legDistance: '4 км • Мелитополь' }
]

const activeStopIndex = ref(0)
const visitedIds = ref<string[]>([TEMPLE_TOUR_STOPS[0]!.id])
const isAudioPlaying = ref(false)
const audioSeconds = ref(38)
let audioTimer: ReturnType<typeof setInterval> | null = null

const currentStop = computed<TempleTourStop>(() => {
  return TEMPLE_TOUR_STOPS[activeStopIndex.value] ?? TEMPLE_TOUR_STOPS[0]!
})

const currentMapNode = computed<MapNode>(() => {
  return MAP_NODES[activeStopIndex.value] ?? MAP_NODES[0]!
})

const activeRoutePath = computed(() => {
  const pts = MAP_NODES.slice(0, activeStopIndex.value + 1).map(n => `${n.x},${n.y}`)
  return pts.length > 1 ? `M ${pts.join(' L ')}` : ''
})

const fullRoutePath = computed(() => {
  const pts = MAP_NODES.map(n => `${n.x},${n.y}`)
  return `M ${pts.join(' L ')}`
})

const visitedCount = computed(() => visitedIds.value.length)

const formattedElapsed = computed(() => {
  const mins = Math.floor(audioSeconds.value / 60)
  const secs = audioSeconds.value % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
})

const audioProgressPercent = computed(() => {
  return Math.min(100, Math.round((audioSeconds.value / 340) * 100))
})

function selectStop(index: number) {
  if (index < 0 || index >= TEMPLE_TOUR_STOPS.length) return
  activeStopIndex.value = index
  const stop = TEMPLE_TOUR_STOPS[index]
  if (stop && !visitedIds.value.includes(stop.id)) {
    visitedIds.value.push(stop.id)
  }
  stopAudio()
  audioSeconds.value = 12
}

function stopAudio() {
  isAudioPlaying.value = false
  if (audioTimer) {
    clearInterval(audioTimer)
    audioTimer = null
  }
}

function toggleAudio() {
  if (isAudioPlaying.value) {
    stopAudio()
  } else {
    isAudioPlaying.value = true
    audioTimer = setInterval(() => {
      if (audioSeconds.value < 340) {
        audioSeconds.value += 1
      } else {
        stopAudio()
      }
    }, 1000)
  }
}

onUnmounted(() => {
  stopAudio()
})
</script>

<template>
  <section id="temples" :class="['integrated-tour-section', `variant-${props.variant}`]">
    <div class="tour-section-header">
      <div>
        <span class="tour-eyebrow">
          {{ props.variant === 'archive' ? 'ПАЛОМНИЧЕСКИЙ МАРШРУТ • КАРТА ДЕЛА № 7' : 'ИНТЕРАКТИВНАЯ КАРТА-ЭКСКУРСИЯ ПО ХРАМАМ' }}
        </span>
        <h2 class="tour-heading">Паломнический маршрут: от Днепра до Приазовья</h2>
        <p class="tour-subtitle">
          Нажимайте на точки маршрута на карте Запорожского края, чтобы пройти путь от Свято-Покровского собора в старом Александровске до монастырей Мелитополя.
        </p>
      </div>

      <!-- Pilgrim Passport Progress -->
      <div class="pilgrim-progress-pill">
        <span class="prog-label">Пройдено святынь:</span>
        <strong class="prog-count">{{ visitedCount }} / {{ TEMPLE_TOUR_STOPS.length }}</strong>
        <div class="prog-dots">
          <span
            v-for="(stop, i) in TEMPLE_TOUR_STOPS"
            :key="stop.id"
            :class="['prog-dot', { visited: visitedIds.includes(stop.id), current: i === activeStopIndex }]"
            @click="selectStop(i)"
            :title="stop.name"
          ></span>
        </div>
      </div>
    </div>

    <!-- INTERACTIVE MAP + ACTIVE TEMPLE STAGE -->
    <div class="tour-interactive-grid">
      <!-- Left: Stylized SVG Map of Zaporizhzhia Eparchy Route -->
      <div class="map-panel">
        <div class="map-panel-top">
          <span class="map-title">Схема паломнического пути епархии</span>
          <span class="map-leg-badge">{{ currentMapNode.legDistance }}</span>
        </div>

        <div class="svg-map-wrap">
          <svg viewBox="0 0 640 360" class="eparchy-map-svg" role="img" aria-label="Карта маршрута по храмам Запорожской епархии">
            <!-- Subtle Map Grid -->
            <defs>
              <pattern id="mapGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" stroke-opacity="0.07" stroke-width="1" />
              </pattern>
            </defs>
            <rect width="640" height="360" fill="url(#mapGrid)" class="map-bg-rect" />

            <!-- Dnieper River & Khortytsia Island -->
            <path
              d="M 45 0 C 80 65, 140 90, 145 150 C 150 215, 90 250, 70 360"
              fill="none"
              class="dnieper-river"
              stroke-width="26"
              stroke-linecap="round"
            />
            <ellipse cx="135" cy="175" rx="22" ry="38" transform="rotate(-12 135 175)" class="khortytsia-island" />
            <text x="82" y="45" class="map-geo-label">р. Днепр</text>
            <text x="112" y="179" class="map-island-label">о. Хортица</text>
            <text x="210" y="55" class="map-region-label">Г. ЗАПОРОЖЬЕ</text>
            <text x="455" y="218" class="map-region-label">ПРИАЗОВЬЕ • МЕЛИТОПОЛЬ</text>

            <!-- Full dashed route -->
            <path :d="fullRoutePath" fill="none" class="route-line-bg" stroke-width="3" stroke-dasharray="6 6" />

            <!-- Active completed route -->
            <path
              v-if="activeRoutePath"
              :d="activeRoutePath"
              fill="none"
              class="route-line-active"
              stroke-width="4"
              stroke-linecap="round"
              stroke-linejoin="round"
            />

            <!-- Interactive Temple Nodes -->
            <g
              v-for="(node, idx) in MAP_NODES"
              :key="node.id"
              class="map-node-group"
              @click="selectStop(idx)"
            >
              <!-- Pulse ring on active -->
              <circle
                v-if="idx === activeStopIndex"
                :cx="node.x"
                :cy="node.y"
                r="20"
                class="node-pulse-ring"
              />
              <!-- Pin circle -->
              <circle
                :cx="node.x"
                :cy="node.y"
                :r="idx === activeStopIndex ? 13 : 10"
                :class="[
                  'node-circle',
                  {
                    active: idx === activeStopIndex,
                    visited: visitedIds.includes(node.id) && idx !== activeStopIndex
                  }
                ]"
              />
              <!-- Number inside pin -->
              <text :x="node.x" :y="node.y + 4" text-anchor="middle" class="node-number">
                {{ idx + 1 }}
              </text>
              <!-- Short name label -->
              <text
                :x="node.labelX"
                :y="node.labelY"
                text-anchor="middle"
                :class="['node-label', { active: idx === activeStopIndex }]"
              >
                {{ node.shortName }}
              </text>
            </g>
          </svg>
        </div>

        <!-- Compact Quick-Jump Route Strip below map -->
        <div class="map-leg-strip">
          <button
            v-for="(stop, idx) in TEMPLE_TOUR_STOPS"
            :key="stop.id"
            :class="['leg-chip', { active: idx === activeStopIndex, visited: visitedIds.includes(stop.id) }]"
            @click="selectStop(idx)"
          >
            <span>{{ stop.number }}.</span>
            <span class="leg-chip-name">{{ stop.district.split(',')[0] }}</span>
            <span v-if="visitedIds.includes(stop.id)" class="leg-check">✓</span>
          </button>
        </div>
      </div>

      <!-- Right: Active Stop Details & Audio Guide -->
      <div class="tour-stage-card">
        <div class="tour-photo-frame">
          <img
            :src="currentStop.imageUrl"
            :alt="currentStop.name"
            :class="['tour-main-photo', `filter-${props.filterMode}`]"
          />
          <div class="photo-overlay-caption">
            <span>{{ currentStop.foundedYear }}</span>
            <span>{{ currentStop.visitingHours }}</span>
          </div>
        </div>

        <!-- Live Audio Guide Player -->
        <div class="audio-guide-widget">
          <button class="audio-play-btn" @click="toggleAudio" :title="isAudioPlaying ? 'Пауза' : 'Слушать аудиогид'">
            {{ isAudioPlaying ? '⏸' : '▶' }}
          </button>
          <div class="audio-meta">
            <div class="audio-title-row">
              <span class="audio-label">Аудиогид: {{ currentStop.audioGuideTitle }}</span>
              <span class="audio-time">{{ formattedElapsed }} / {{ currentStop.audioDuration }}</span>
            </div>
            <div class="audio-track">
              <div class="audio-fill" :style="{ width: `${audioProgressPercent}%` }"></div>
            </div>
          </div>
        </div>

        <div class="stop-badges">
          <span class="stop-badge-primary">Остановка № {{ currentStop.number }}</span>
          <span class="stop-badge-secondary">{{ currentStop.architecturalStyle }}</span>
        </div>

        <h3 class="stop-title">{{ currentStop.name }}</h3>
        <p class="stop-address">📍 {{ currentStop.address }} • {{ currentStop.coordinatesNote }}</p>
        <p class="stop-history">{{ currentStop.historicalNote }}</p>

        <div class="relics-box">
          <h4 class="relics-heading">Святыни этой остановки:</h4>
          <ul class="relics-list">
            <li v-for="relic in currentStop.sacredRelics" :key="relic">{{ relic }}</li>
          </ul>
        </div>

        <div class="tour-nav-footer">
          <button
            class="tour-prev-btn"
            :disabled="activeStopIndex === 0"
            @click="selectStop(activeStopIndex - 1)"
          >
            ← Предыдущая
          </button>
          <button
            class="tour-next-btn"
            :disabled="activeStopIndex === TEMPLE_TOUR_STOPS.length - 1"
            @click="selectStop(activeStopIndex + 1)"
          >
            Следующая остановка →
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.integrated-tour-section {
  position: relative;
}

.tour-section-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1.5rem;
  flex-wrap: wrap;
  margin-bottom: 1.6rem;
}

.tour-eyebrow {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  margin-bottom: 0.4rem;
}

.tour-heading {
  margin: 0 0 0.45rem 0;
  font-size: 1.65rem;
  line-height: 1.25;
}

.tour-subtitle {
  margin: 0;
  font-size: 0.95rem;
  max-width: 660px;
  line-height: 1.55;
  opacity: 0.85;
}

.pilgrim-progress-pill {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.55rem 1rem;
  border-radius: 6px;
  font-size: 0.82rem;
}

.prog-dots {
  display: flex;
  gap: 0.35rem;
}

.prog-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.16);
  cursor: pointer;
  transition: transform 0.2s;
}

.prog-dot.visited {
  background: #8c6b32;
}

.prog-dot.current {
  transform: scale(1.35);
  box-shadow: 0 0 0 2px rgba(184, 134, 11, 0.35);
}

/* Main 2-column Interactive Grid */
.tour-interactive-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: 1.5rem;
  align-items: start;
}

/* Map Panel */
.map-panel {
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  min-width: 0;
}

.map-panel-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.map-title {
  font-size: 0.92rem;
  font-weight: 700;
}

.map-leg-badge {
  font-size: 0.74rem;
  font-weight: 700;
  padding: 0.25rem 0.65rem;
  border-radius: 4px;
}

.svg-map-wrap {
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid rgba(0, 0, 0, 0.1);
}

.eparchy-map-svg {
  width: 100%;
  height: auto;
  display: block;
}

.map-geo-label,
.map-island-label,
.map-region-label {
  font-family: 'Inter', sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  opacity: 0.55;
  pointer-events: none;
}

.map-island-label {
  font-size: 9px;
}

.map-node-group {
  cursor: pointer;
}

.node-pulse-ring {
  fill: none;
  stroke-width: 2;
  opacity: 0.5;
  animation: pulseMap 1.8s infinite;
}

@keyframes pulseMap {
  0% { r: 13; opacity: 0.7; }
  100% { r: 24; opacity: 0; }
}

.node-number {
  font-family: 'Inter', sans-serif;
  font-size: 10px;
  font-weight: 700;
  fill: #fff;
  pointer-events: none;
}

.node-label {
  font-family: 'Inter', sans-serif;
  font-size: 10.5px;
  font-weight: 600;
  pointer-events: none;
}

.node-label.active {
  font-weight: 800;
}

.map-leg-strip {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.45rem;
}

.leg-chip {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.45rem 0.55rem;
  font-size: 0.74rem;
  cursor: pointer;
  border-radius: 4px;
  text-align: left;
  transition: all 0.2s;
}

.leg-chip-name {
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.leg-check {
  font-weight: 700;
  font-size: 0.72rem;
}

/* Stage Card */
.tour-stage-card {
  padding: 1.4rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  min-width: 0;
}

.tour-photo-frame {
  position: relative;
  overflow: hidden;
  border-radius: 6px;
}

.tour-main-photo {
  width: 100%;
  height: 255px;
  object-fit: cover;
  display: block;
}

.photo-overlay-caption {
  display: flex;
  justify-content: space-between;
  padding: 0.45rem 0.75rem;
  font-size: 0.74rem;
  background: rgba(20, 16, 12, 0.82);
  color: #f4ebd9;
}

.audio-guide-widget {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.7rem 0.9rem;
  border-radius: 6px;
}

.audio-play-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  cursor: pointer;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.audio-meta {
  flex: 1;
  min-width: 0;
}

.audio-title-row {
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
  font-size: 0.78rem;
  font-weight: 600;
  margin-bottom: 0.35rem;
}

.audio-label {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.audio-time {
  opacity: 0.75;
  flex-shrink: 0;
}

.audio-track {
  height: 5px;
  border-radius: 3px;
  background: rgba(0, 0, 0, 0.12);
  overflow: hidden;
}

.audio-fill {
  height: 100%;
  transition: width 0.3s linear;
}

.stop-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.stop-badge-primary,
.stop-badge-secondary {
  font-size: 0.7rem;
  font-weight: 700;
  padding: 0.22rem 0.6rem;
  border-radius: 3px;
}

.stop-title {
  margin: 0;
  font-size: 1.35rem;
  line-height: 1.25;
}

.stop-address {
  margin: 0;
  font-size: 0.82rem;
  font-weight: 600;
  opacity: 0.85;
}

.stop-history {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.55;
}

.relics-box {
  padding: 0.75rem 0.95rem;
  border-radius: 4px;
}

.relics-heading {
  margin: 0 0 0.35rem 0;
  font-size: 0.84rem;
}

.relics-list {
  margin: 0;
  padding-left: 1.1rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-size: 0.82rem;
  line-height: 1.4;
}

.tour-nav-footer {
  display: flex;
  justify-content: space-between;
  gap: 0.8rem;
  padding-top: 0.65rem;
  border-top: 1px solid rgba(0, 0, 0, 0.08);
}

.tour-prev-btn,
.tour-next-btn {
  padding: 0.5rem 0.95rem;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  border-radius: 4px;
}

.tour-prev-btn:disabled,
.tour-next-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

/* =========================================
   VARIANT 1: CHRONICLE
   ========================================= */
.variant-chronicle {
  font-family: 'EB Garamond', Georgia, serif;
  color: #2c221e;
}
.variant-chronicle .tour-eyebrow { color: #9e7315; font-family: 'Inter', sans-serif; }
.variant-chronicle .tour-heading,
.variant-chronicle .stop-title { font-family: 'Playfair Display', serif; }
.variant-chronicle .pilgrim-progress-pill,
.variant-chronicle .map-panel,
.variant-chronicle .tour-stage-card {
  background: #fdfbf6;
  border: 1px solid #d4c4a8;
  box-shadow: 0 8px 24px rgba(44, 34, 30, 0.06);
}
.variant-chronicle .eparchy-map-svg { background: #f5efe2; color: #5a4a3c; }
.variant-chronicle .dnieper-river { stroke: #c5d6dc; }
.variant-chronicle .khortytsia-island { fill: #e3d6be; stroke: #b8a382; stroke-width: 1.5; }
.variant-chronicle .route-line-bg { stroke: #cbb999; }
.variant-chronicle .route-line-active { stroke: #b8860b; }
.variant-chronicle .node-pulse-ring { stroke: #b8860b; }
.variant-chronicle .node-circle { fill: #8a7968; stroke: #fdfbf6; stroke-width: 2; }
.variant-chronicle .node-circle.visited { fill: #8c6b32; }
.variant-chronicle .node-circle.active { fill: #b8860b; }
.variant-chronicle .node-label { fill: #3e3229; }
.variant-chronicle .node-label.active { fill: #8c6b32; }
.variant-chronicle .map-leg-badge,
.variant-chronicle .stop-badge-primary { background: #8c6b32; color: #fff; font-family: 'Inter', sans-serif; }
.variant-chronicle .stop-badge-secondary { background: #efe6d5; color: #4e3f37; font-family: 'Inter', sans-serif; }
.variant-chronicle .leg-chip { background: #f5efe2; border: 1px solid #d4c4a8; color: #2c221e; }
.variant-chronicle .leg-chip.active { background: #8c6b32; color: #fff; border-color: #8c6b32; }
.variant-chronicle .audio-guide-widget,
.variant-chronicle .relics-box { background: #f5efe2; border: 1px solid #dfd2b9; }
.variant-chronicle .audio-play-btn,
.variant-chronicle .audio-fill { background: #8c6b32; color: #fff; }
.variant-chronicle .tour-prev-btn { background: #fdfbf6; border: 1px solid #8c6b32; color: #8c6b32; }
.variant-chronicle .tour-next-btn { background: #8c6b32; border: 1px solid #8c6b32; color: #fff; }

/* =========================================
   VARIANT 2: SILENCE & LIGHT
   ========================================= */
.variant-silence {
  font-family: 'Inter', sans-serif;
  color: #2d3436;
}
.variant-silence .tour-eyebrow { color: #7a8b82; }
.variant-silence .tour-heading,
.variant-silence .stop-title { font-family: 'Playfair Display', serif; font-weight: 500; }
.variant-silence .pilgrim-progress-pill,
.variant-silence .map-panel,
.variant-silence .tour-stage-card {
  background: #ffffff;
  border: 1px solid #ebe8e0;
  border-radius: 16px;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.04);
}
.variant-silence .eparchy-map-svg { background: #f7f6f2; color: #4a5550; }
.variant-silence .dnieper-river { stroke: #d2e0df; }
.variant-silence .khortytsia-island { fill: #e6ece8; stroke: #b8c6be; stroke-width: 1.5; }
.variant-silence .route-line-bg { stroke: #d5d9d6; }
.variant-silence .route-line-active { stroke: #2f4538; }
.variant-silence .node-pulse-ring { stroke: #2f4538; }
.variant-silence .node-circle { fill: #95a39b; stroke: #fff; stroke-width: 2; }
.variant-silence .node-circle.visited { fill: #5e7869; }
.variant-silence .node-circle.active { fill: #2f4538; }
.variant-silence .node-label { fill: #4a5550; }
.variant-silence .node-label.active { fill: #2f4538; }
.variant-silence .prog-dot.visited { background: #2f4538; }
.variant-silence .map-leg-badge,
.variant-silence .stop-badge-primary { background: #2f4538; color: #fff; border-radius: 50px; }
.variant-silence .stop-badge-secondary { background: #eef2ef; color: #2f4538; border-radius: 50px; }
.variant-silence .leg-chip { background: #f8f7f3; border: 1px solid #ebe8e0; color: #2d3436; border-radius: 50px; }
.variant-silence .leg-chip.active { background: #2f4538; color: #fff; border-color: #2f4538; }
.variant-silence .audio-guide-widget,
.variant-silence .relics-box { background: #f8f7f3; border: 1px solid #ebe8e0; border-radius: 10px; }
.variant-silence .audio-play-btn,
.variant-silence .audio-fill { background: #2f4538; color: #fff; }
.variant-silence .tour-prev-btn { background: #fff; border: 1px solid #d4d0c5; color: #2d3436; border-radius: 50px; }
.variant-silence .tour-next-btn { background: #2f4538; border: 1px solid #2f4538; color: #fff; border-radius: 50px; }

/* =========================================
   VARIANT 3: ARCHIVE
   ========================================= */
.variant-archive {
  font-family: 'PT Serif', serif;
  color: #2b211a;
}
.variant-archive .tour-eyebrow { font-family: 'Courier Prime', monospace; color: #8b3a2b; }
.variant-archive .pilgrim-progress-pill,
.variant-archive .map-panel,
.variant-archive .tour-stage-card {
  background: #f9f5eb;
  border: 1px solid #bfa888;
  box-shadow: 4px 5px 0 rgba(58, 42, 28, 0.14);
}
.variant-archive .eparchy-map-svg { background: #efe6d4; color: #4a3c31; }
.variant-archive .dnieper-river { stroke: #c4cfd2; }
.variant-archive .khortytsia-island { fill: #dfd2b9; stroke: #8a7b66; stroke-width: 1.5; }
.variant-archive .route-line-bg { stroke: #b8a382; }
.variant-archive .route-line-active { stroke: #8b3a2b; }
.variant-archive .node-pulse-ring { stroke: #8b3a2b; }
.variant-archive .node-circle { fill: #8a7b66; stroke: #f9f5eb; stroke-width: 2; }
.variant-archive .node-circle.visited { fill: #5a4a3c; }
.variant-archive .node-circle.active { fill: #8b3a2b; }
.variant-archive .node-label { fill: #2b211a; font-family: 'Courier Prime', monospace; }
.variant-archive .node-label.active { fill: #8b3a2b; }
.variant-archive .prog-dot.visited { background: #8b3a2b; }
.variant-archive .map-leg-badge,
.variant-archive .stop-badge-primary { font-family: 'Courier Prime', monospace; background: #8b3a2b; color: #fff; border-radius: 0; }
.variant-archive .stop-badge-secondary { font-family: 'Courier Prime', monospace; background: #e6dac3; color: #2b211a; border-radius: 0; }
.variant-archive .leg-chip { font-family: 'Courier Prime', monospace; background: #ede4d3; border: 1px solid #bfa888; color: #2b211a; border-radius: 0; }
.variant-archive .leg-chip.active { background: #2b211a; color: #f9f5eb; border-color: #2b211a; }
.variant-archive .audio-guide-widget,
.variant-archive .relics-box { background: #efe6d4; border: 1px dashed #8a7b66; }
.variant-archive .audio-play-btn,
.variant-archive .audio-fill { background: #2b211a; color: #f9f5eb; }
.variant-archive .tour-prev-btn { font-family: 'Courier Prime', monospace; background: #ede4d3; border: 1px solid #2b211a; color: #2b211a; border-radius: 0; }
.variant-archive .tour-next-btn { font-family: 'Courier Prime', monospace; background: #2b211a; border: 1px solid #2b211a; color: #f9f5eb; border-radius: 0; }

/* Filters */
.filter-sepia { filter: sepia(0.75) contrast(1.06) brightness(0.95); }
.filter-bw { filter: grayscale(1) contrast(1.18) brightness(0.96); }
.filter-vintage { filter: sepia(0.35) saturate(0.85) contrast(1.05); }
.filter-natural { filter: none; }

@media (max-width: 1024px) {
  .tour-interactive-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .map-leg-strip {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
