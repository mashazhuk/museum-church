<script setup lang="ts">
import { ref } from 'vue'
import { TEMPLE_TOUR_STOPS } from '@/data/museumData'
import type { TempleTourStop, PhotoFilterMode } from '@/types/museum'
import OrthodoxCross from '@/components/OrthodoxCross.vue'

const props = defineProps<{
  filterMode: PhotoFilterMode
}>()

const activeStopIndex = ref<number>(0)
const isAudioPlaying = ref<boolean>(false)
const savedStops = ref<string[]>(['tour-pokrovsky', 'tour-standrew'])

function selectStop(index: number) {
  activeStopIndex.value = index
  isAudioPlaying.value = false
}

function toggleAudio() {
  isAudioPlaying.value = !isAudioPlaying.value
}

function toggleSaveStop(id: string) {
  if (savedStops.value.includes(id)) {
    savedStops.value = savedStops.value.filter(item => item !== id)
  } else {
    savedStops.value.push(id)
  }
}

const currentStop = () => TEMPLE_TOUR_STOPS[activeStopIndex.value] || TEMPLE_TOUR_STOPS[0]!
</script>

<template>
  <div class="temple-tour-wrapper paper-texture">
    <!-- Header Banner -->
    <section class="tour-hero-section">
      <div class="orthodox-crest-wrap">
        <OrthodoxCross :size="38" color="#B68D40" :glow="true" />
      </div>
      <span class="hero-eyebrow">ВИРТУАЛЬНОЕ ПАЛОМНИЧЕСТВО • ЗАПОРОЖСКАЯ ЕПАРХИЯ УПЦ</span>
      <h1 class="hero-title">Экскурсия по соборам и храмам Запорожья</h1>
      <p class="hero-description">
        Интерактивный паломнический маршрут по ключевым святыням, монастырям и кафедральным соборам города с аудиогидом, исторической справкой и описанием святынь.
      </p>

      <!-- Quick Metrics Bar -->
      <div class="route-metrics-bar">
        <div class="metric-item">
          <span class="m-val">6</span>
          <span class="m-lbl">Главных святынь</span>
        </div>
        <div class="metric-divider"></div>
        <div class="metric-item">
          <span class="m-val">28 км</span>
          <span class="m-lbl">Протяженность маршрута</span>
        </div>
        <div class="metric-divider"></div>
        <div class="metric-item">
          <span class="m-val">1 день</span>
          <span class="m-lbl">Время паломничества</span>
        </div>
        <div class="metric-divider"></div>
        <div class="metric-item">
          <span class="m-val">{{ savedStops.length }}</span>
          <span class="m-lbl">В моем маршруте</span>
        </div>
      </div>
    </section>

    <!-- Main Two-Column Tour Experience -->
    <div class="tour-main-grid">
      <!-- Left Column: Interactive Waypoint Trail -->
      <aside class="trail-navigation-card">
        <div class="trail-card-header">
          <h3 class="trail-header-title">
            <OrthodoxCross :size="18" color="#B68D40" />
            <span>Остановки маршрута</span>
          </h3>
          <span class="trail-note">Выберите храм</span>
        </div>

        <div class="trail-stops-list">
          <div 
            v-for="(stop, idx) in TEMPLE_TOUR_STOPS" 
            :key="stop.id"
            :class="['trail-stop-item', { 'active': activeStopIndex === idx }]"
            @click="selectStop(idx)"
          >
            <div class="stop-number-badge">
              <span class="badge-num">{{ stop.number }}</span>
              <div v-if="activeStopIndex === idx" class="active-cross-indicator">
                <OrthodoxCross :size="12" color="#FFFFFF" />
              </div>
            </div>

            <div class="stop-summary-text">
              <h4 class="stop-name">{{ stop.name }}</h4>
              <p class="stop-district">{{ stop.district }} • {{ stop.foundedYear }}</p>
            </div>

            <button 
              class="bookmark-btn" 
              :class="{ 'bookmarked': savedStops.includes(stop.id) }"
              @click.stop="toggleSaveStop(stop.id)"
              :title="savedStops.includes(stop.id) ? 'Удалить из избранного' : 'Добавить в избранный маршрут'"
            >
              {{ savedStops.includes(stop.id) ? '★' : '☆' }}
            </button>
          </div>
        </div>

        <!-- Pilgrim Advice Box -->
        <div class="pilgrim-rules-box">
          <h5 class="rules-title">Паломнику на заметку:</h5>
          <p class="rules-text">
            Богослужения в соборах совершаются ежедневно: утреннее — с 8:00, вечернее — с 16:00. При посещении монастырей рекомендуется скромная благоговейная форма одежды.
          </p>
        </div>
      </aside>

      <!-- Right Column: Active Temple Detailed Dossier -->
      <main class="temple-detail-dossier">
        <!-- Main Photo Frame with Passe-partout -->
        <div class="temple-photo-showcase">
          <div class="photo-passepartout">
            <img 
              :src="currentStop().imageUrl" 
              :alt="currentStop().name" 
              :class="['showcase-image', `filter-${props.filterMode}`]" 
            />
            <div class="photo-corner-overlay">
              <span class="orthodox-watermark">
                <OrthodoxCross :size="24" color="#D4AF37" :glow="true" />
              </span>
            </div>
            <div class="photo-info-ribbon">
              <span>{{ currentStop().architecturalStyle }}</span>
            </div>
          </div>
        </div>

        <!-- Temple Name & Official Passport -->
        <div class="dossier-meta-section">
          <div class="dossier-number-tag">
            <span>ОСТАНОВКА № {{ currentStop().number }} ПАЛОМНИЧЕСКОГО ПУТИ</span>
          </div>

          <h2 class="dossier-temple-title">{{ currentStop().name }}</h2>
          <p class="dossier-address">
            📍 {{ currentStop().address }} ({{ currentStop().coordinatesNote }})
          </p>

          <!-- Audio Guide Bell Player Component -->
          <div class="audio-guide-player">
            <div class="player-left">
              <button 
                class="play-toggle-btn" 
                @click="toggleAudio"
                :title="isAudioPlaying ? 'Приостановить' : 'Слушать колокольный звон и историю'"
              >
                <span class="play-icon">{{ isAudioPlaying ? '⏸' : '▶' }}</span>
              </button>
              <div class="audio-info">
                <span class="audio-title">{{ currentStop().audioGuideTitle }}</span>
                <span class="audio-sub">
                  {{ isAudioPlaying ? '🔔 Воспроизведение колокольного перезвона...' : 'Аудиогид музея Запорожской епархии' }}
                </span>
              </div>
            </div>

            <div class="audio-waveform-bars" :class="{ 'playing': isAudioPlaying }">
              <span class="wave-bar"></span>
              <span class="wave-bar"></span>
              <span class="wave-bar"></span>
              <span class="wave-bar"></span>
              <span class="wave-bar"></span>
              <span class="wave-bar"></span>
              <span class="wave-bar"></span>
            </div>
          </div>

          <!-- History & Architecture -->
          <div class="historical-article-box">
            <h3 class="article-heading">
              <OrthodoxCross :size="16" color="#B68D40" />
              <span>Историческое свидетельство</span>
            </h3>
            <p class="article-body">
              {{ currentStop().historicalNote }}
            </p>
          </div>

          <!-- Sacred Relics Grid -->
          <div class="sacred-relics-box">
            <h3 class="article-heading">
              <OrthodoxCross :size="16" color="#B68D40" />
              <span>Главные святыни храма</span>
            </h3>
            <div class="relics-list-grid">
              <div 
                v-for="(relic, rIdx) in currentStop().sacredRelics" 
                :key="rIdx" 
                class="relic-item-badge"
              >
                <span class="relic-cross">☦</span>
                <span class="relic-name">{{ relic }}</span>
              </div>
            </div>
          </div>

          <!-- Navigation Prev / Next Controls -->
          <div class="tour-stepper-footer">
            <button 
              class="stepper-btn prev" 
              :disabled="activeStopIndex === 0"
              @click="selectStop(activeStopIndex - 1)"
            >
              ← Предыдущая святыня
            </button>

            <div class="stepper-counter">
              {{ activeStopIndex + 1 }} из {{ TEMPLE_TOUR_STOPS.length }}
            </div>

            <button 
              class="stepper-btn next" 
              :disabled="activeStopIndex === TEMPLE_TOUR_STOPS.length - 1"
              @click="selectStop(activeStopIndex + 1)"
            >
              Следующая святыня →
            </button>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
.temple-tour-wrapper {
  width: 100%;
  min-height: 100vh;
  padding: 3rem 1.5rem 5rem;
  background-color: var(--c1-bg);
  color: var(--c1-text);
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* Hero Section */
.tour-hero-section {
  text-align: center;
  max-width: 820px;
  margin-bottom: 3.5rem;
}

.orthodox-crest-wrap {
  margin-bottom: 1rem;
}

.hero-eyebrow {
  display: block;
  font-family: var(--font-typewriter);
  font-size: 0.78rem;
  font-weight: bold;
  letter-spacing: 0.14em;
  color: var(--c1-gold-dark);
  margin-bottom: 0.6rem;
}

.hero-title {
  font-family: var(--font-serif-header);
  font-size: 2.5rem;
  font-weight: 500;
  color: #1F1914;
  margin-bottom: 0.8rem;
  letter-spacing: 0.04em;
}

.hero-description {
  font-family: var(--font-serif-body);
  font-size: 1.05rem;
  line-height: 1.6;
  color: #554A3D;
  margin-bottom: 2rem;
}

/* Metrics Bar */
.route-metrics-bar {
  display: inline-flex;
  align-items: center;
  background: #FFFDF9;
  border: 1px solid #D5C9B3;
  padding: 0.8rem 2rem;
  border-radius: 999px;
  box-shadow: 0 8px 25px rgba(50, 40, 30, 0.08);
  gap: 1.75rem;
}

.metric-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.m-val {
  font-family: var(--font-serif-header);
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--c1-gold-dark);
}

.m-lbl {
  font-size: 0.72rem;
  color: #7A6F60;
  font-weight: 500;
}

.metric-divider {
  width: 1px;
  height: 28px;
  background: #E2D7C4;
}

/* Tour Main Grid */
.tour-main-grid {
  display: grid;
  grid-template-columns: 340px 1fr;
  gap: 2.5rem;
  max-width: 1200px;
  width: 100%;
  align-items: start;
}

/* Left Sidebar: Trail Navigation */
.trail-navigation-card {
  background: #FFFDF9;
  border: 1px solid #D8CEBE;
  border-radius: 6px;
  box-shadow: 0 10px 30px rgba(50, 40, 30, 0.08);
  overflow: hidden;
}

.trail-card-header {
  padding: 1.25rem 1.5rem;
  background: #F4EFE6;
  border-bottom: 1px solid #D8CEBE;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.trail-header-title {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-serif-header);
  font-size: 1.15rem;
  color: #1F1914;
}

.trail-note {
  font-size: 0.72rem;
  color: #7A6F60;
  font-family: var(--font-typewriter);
}

.trail-stops-list {
  display: flex;
  flex-direction: column;
}

.trail-stop-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.25rem;
  border-bottom: 1px solid #EFE8DA;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
}

.trail-stop-item:hover {
  background: #FAF6ED;
}

.trail-stop-item.active {
  background: #F2EADA;
  border-left: 4px solid var(--c1-gold-dark);
}

.stop-number-badge {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #E8DEC8;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.85rem;
  color: #4A3E31;
  position: relative;
  flex-shrink: 0;
}

.trail-stop-item.active .stop-number-badge {
  background: var(--c1-gold-dark);
  color: #FFF;
}

.active-cross-indicator {
  position: absolute;
  top: -4px;
  right: -4px;
  background: #7A2424;
  border-radius: 50%;
  width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stop-summary-text {
  flex: 1;
}

.stop-name {
  font-family: var(--font-serif-header);
  font-size: 0.95rem;
  font-weight: 600;
  color: #1F1914;
  line-height: 1.25;
  margin-bottom: 0.2rem;
}

.stop-district {
  font-size: 0.75rem;
  color: #6B6154;
}

.bookmark-btn {
  font-size: 1.2rem;
  color: #C4B59D;
  transition: color 0.2s ease;
}

.bookmark-btn:hover, .bookmark-btn.bookmarked {
  color: #B68D40;
}

.pilgrim-rules-box {
  padding: 1.25rem;
  background: #F7F3EA;
  border-top: 1px solid #D8CEBE;
  font-size: 0.78rem;
  line-height: 1.5;
  color: #554A3D;
}

.rules-title {
  font-weight: 700;
  color: #3D352B;
  margin-bottom: 0.3rem;
}

/* Right Detail Dossier */
.temple-detail-dossier {
  background: #FAF8F2;
  border: 1px solid #D5C9B3;
  border-radius: 6px;
  box-shadow: 0 15px 45px rgba(50, 40, 30, 0.1);
  padding: 2.5rem;
}

/* Photo Showcase */
.temple-photo-showcase {
  margin-bottom: 2rem;
}

.photo-passepartout {
  position: relative;
  background: #EFE8DA;
  border: 1px solid #CFC2AC;
  padding: 1rem;
  border-radius: 4px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
}

.showcase-image {
  width: 100%;
  height: 380px;
  object-fit: cover;
  border-radius: 2px;
  display: block;
}

.photo-corner-overlay {
  position: absolute;
  top: 1.5rem;
  right: 1.5rem;
  background: rgba(20, 18, 16, 0.65);
  padding: 0.5rem;
  border-radius: 50%;
  backdrop-filter: blur(4px);
}

.photo-info-ribbon {
  position: absolute;
  bottom: 1.5rem;
  left: 1.5rem;
  background: rgba(25, 20, 15, 0.85);
  color: #FAF4E8;
  font-size: 0.75rem;
  padding: 0.35rem 0.85rem;
  border-radius: 4px;
  backdrop-filter: blur(4px);
  border-left: 2px solid var(--c1-gold);
}

/* Meta Section */
.dossier-number-tag {
  font-family: var(--font-typewriter);
  font-size: 0.75rem;
  font-weight: bold;
  letter-spacing: 0.1em;
  color: var(--c1-gold-dark);
  margin-bottom: 0.4rem;
}

.dossier-temple-title {
  font-family: var(--font-serif-header);
  font-size: 2.1rem;
  font-weight: 600;
  color: #1F1914;
  margin-bottom: 0.4rem;
  line-height: 1.2;
}

.dossier-address {
  font-size: 0.88rem;
  color: #6B5B49;
  font-style: italic;
  margin-bottom: 1.75rem;
}

/* Audio Player */
.audio-guide-player {
  background: #F1EAE0;
  border: 1px solid #D5C7B0;
  border-radius: 6px;
  padding: 1rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 2rem;
}

.player-left {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.play-toggle-btn {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--c1-gold-dark);
  color: #FFF;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(140, 106, 40, 0.35);
  transition: all 0.2s ease;
}

.play-toggle-btn:hover {
  background: #A67D28;
  transform: scale(1.05);
}

.play-icon {
  font-size: 1.1rem;
  margin-left: 2px;
}

.audio-info {
  display: flex;
  flex-direction: column;
}

.audio-title {
  font-family: var(--font-serif-header);
  font-size: 0.98rem;
  font-weight: 600;
  color: #1F1914;
}

.audio-sub {
  font-size: 0.75rem;
  color: #7A6F60;
}

/* Waveform simulation */
.audio-waveform-bars {
  display: flex;
  align-items: center;
  gap: 4px;
  height: 24px;
}

.wave-bar {
  width: 3px;
  height: 8px;
  background: #B68D40;
  border-radius: 2px;
  transition: height 0.2s ease;
}

.audio-waveform-bars.playing .wave-bar:nth-child(1) { animation: bounce 0.6s infinite 0.1s; }
.audio-waveform-bars.playing .wave-bar:nth-child(2) { animation: bounce 0.6s infinite 0.3s; }
.audio-waveform-bars.playing .wave-bar:nth-child(3) { animation: bounce 0.6s infinite 0.2s; }
.audio-waveform-bars.playing .wave-bar:nth-child(4) { animation: bounce 0.6s infinite 0.5s; }
.audio-waveform-bars.playing .wave-bar:nth-child(5) { animation: bounce 0.6s infinite 0.15s; }
.audio-waveform-bars.playing .wave-bar:nth-child(6) { animation: bounce 0.6s infinite 0.4s; }
.audio-waveform-bars.playing .wave-bar:nth-child(7) { animation: bounce 0.6s infinite 0.25s; }

@keyframes bounce {
  0%, 100% { height: 6px; }
  50% { height: 22px; }
}

/* Article Body */
.historical-article-box {
  margin-bottom: 2rem;
}

.article-heading {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-serif-header);
  font-size: 1.2rem;
  color: #1F1914;
  margin-bottom: 0.6rem;
}

.article-body {
  font-family: var(--font-serif-body);
  font-size: 0.95rem;
  line-height: 1.65;
  color: #4A3E31;
}

/* Sacred Relics Grid */
.sacred-relics-box {
  margin-bottom: 2.5rem;
}

.relics-list-grid {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  margin-top: 0.8rem;
}

.relic-item-badge {
  background: #FFFDF9;
  border: 1px solid #DFD5C2;
  border-left: 3px solid var(--c1-gold-dark);
  padding: 0.6rem 1rem;
  border-radius: 3px;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.88rem;
  color: #2F271E;
}

.relic-cross {
  color: var(--c1-gold-dark);
  font-size: 1rem;
  font-weight: bold;
}

/* Stepper Footer */
.tour-stepper-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 1.5rem;
  border-top: 1px solid #E2D7C4;
}

.stepper-btn {
  font-family: var(--font-sans);
  font-size: 0.82rem;
  font-weight: 600;
  padding: 0.6rem 1.25rem;
  border-radius: 4px;
  border: 1px solid #D5C9B3;
  background: #FFFDF9;
  color: #3D352B;
  transition: all 0.2s ease;
}

.stepper-btn:hover:not(:disabled) {
  background: var(--c1-gold-dark);
  color: #FFF;
  border-color: var(--c1-gold-dark);
}

.stepper-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.stepper-counter {
  font-family: var(--font-typewriter);
  font-size: 0.8rem;
  color: #7A6F60;
}

@media (max-width: 950px) {
  .tour-main-grid {
    grid-template-columns: 1fr;
  }
  .route-metrics-bar {
    flex-wrap: wrap;
    border-radius: 12px;
  }
  .showcase-image {
    height: 260px;
  }
}
</style>

