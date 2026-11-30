<script setup lang="ts">
import { ref } from 'vue'
import type { ExhibitItem, PhotoFilterMode } from '@/types/museum'

const props = defineProps<{
  exhibit: ExhibitItem | null
  currentFilter: PhotoFilterMode
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'change-filter', mode: PhotoFilterMode): void
}>()

const isZoomed = ref(false)

function toggleZoom() {
  isZoomed.value = !isZoomed.value
}
</script>

<template>
  <div v-if="exhibit" class="modal-backdrop" @click.self="emit('close')">
    <div class="modal-card">
      <!-- Close Button -->
      <button class="modal-close-btn" @click="emit('close')" title="Закрыть (Esc)">✕</button>

      <div class="modal-grid">
        <!-- Left: Image Viewer with Tone Controls -->
        <div class="viewer-column">
          <div :class="['image-frame', { 'zoomed': isZoomed }]" @click="toggleZoom">
            <img 
              :src="exhibit.imageUrl" 
              :alt="exhibit.title" 
              :class="['exhibit-img', `filter-${props.currentFilter}`]" 
            />
            <div class="zoom-badge">{{ isZoomed ? 'Клик для уменьшения' : '🔍 Клик для увеличения' }}</div>
          </div>

          <!-- Photo Preservation Filter Switcher -->
          <div class="filter-controls">
            <span class="control-label">Режим реставрационного фильтра:</span>
            <div class="filter-buttons">
              <button 
                :class="['filter-btn', { active: props.currentFilter === 'sepia' }]" 
                @click="emit('change-filter', 'sepia')"
              >
                Сепия (архив)
              </button>
              <button 
                :class="['filter-btn', { active: props.currentFilter === 'bw' }]" 
                @click="emit('change-filter', 'bw')"
              >
                Ч/Б (контраст)
              </button>
              <button 
                :class="['filter-btn', { active: props.currentFilter === 'vintage' }]" 
                @click="emit('change-filter', 'vintage')"
              >
                Патина
              </button>
              <button 
                :class="['filter-btn', { active: props.currentFilter === 'natural' }]" 
                @click="emit('change-filter', 'natural')"
              >
                Оригинал
              </button>
            </div>
            <p class="filter-hint">
              * Тонирование позволяет выровнять разнородные по качеству и цвету снимки в один визуальный ряд.
            </p>
          </div>
        </div>

        <!-- Right: Archival Passport & Details -->
        <div class="details-column">
          <div class="passport-header">
            <span class="inv-badge">{{ exhibit.invNumber }}</span>
            <span class="era-tag">{{ exhibit.era }}</span>
          </div>

          <h2 class="exhibit-title">{{ exhibit.title }}</h2>
          <p class="exhibit-year">Датировка: <strong>{{ exhibit.year }}</strong></p>

          <div class="passport-table">
            <div class="p-row">
              <span class="p-key">Фонд:</span>
              <span class="p-val">{{ exhibit.fund }}</span>
            </div>
            <div class="p-row">
              <span class="p-key">Происхождение:</span>
              <span class="p-val">{{ exhibit.provenance }}</span>
            </div>
            <div class="p-row highlight">
              <span class="p-key">Сохранность:</span>
              <span class="p-val">{{ exhibit.preservationStatus }}</span>
            </div>
          </div>

          <div class="exhibit-description-box">
            <h4>Историческая справка:</h4>
            <p>{{ exhibit.description }}</p>
          </div>

          <div class="restoration-advice-box">
            <div class="advice-icon">⚖️</div>
            <div class="advice-body">
              <strong>Рекомендация для экспозиции:</strong>
              <p>
                При низком исходном разрешении фото рекомендуется показ в паспарту с полями не менее 30%, либо в составе тематического коллажа «Архивная папка».
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(10, 12, 16, 0.82);
  backdrop-filter: blur(6px);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  animation: fadeIn 0.2s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.modal-card {
  background: #FFFDF9;
  border-radius: 8px;
  max-width: 950px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.5);
  border: 1px solid #D5C7B0;
  padding: 2.5rem;
}

.modal-close-btn {
  position: absolute;
  top: 1.25rem;
  right: 1.25rem;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #F0E8D8;
  color: #332B22;
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.modal-close-btn:hover {
  background: #A8282B;
  color: #FFF;
}

.modal-grid {
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: 2.5rem;
  align-items: start;
}

/* Image frame */
.image-frame {
  position: relative;
  background: #1A1816;
  border: 1px solid #C8BBA5;
  border-radius: 4px;
  overflow: hidden;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  cursor: zoom-in;
  transition: transform 0.3s ease;
}

.image-frame.zoomed {
  cursor: zoom-out;
}

.exhibit-img {
  width: 100%;
  height: 380px;
  object-fit: contain;
  background: #141312;
  transition: transform 0.4s ease;
}

.image-frame.zoomed .exhibit-img {
  transform: scale(1.6);
}

.zoom-badge {
  position: absolute;
  bottom: 10px;
  right: 10px;
  background: rgba(0, 0, 0, 0.7);
  color: #FFF;
  font-size: 0.72rem;
  padding: 0.2rem 0.6rem;
  border-radius: 4px;
  backdrop-filter: blur(4px);
}

/* Filter controls */
.filter-controls {
  margin-top: 1.25rem;
  background: #F4EFE6;
  border: 1px solid #DFD5C2;
  padding: 1rem;
  border-radius: 6px;
}

.control-label {
  display: block;
  font-size: 0.75rem;
  font-weight: 600;
  color: #4A3E31;
  margin-bottom: 0.5rem;
}

.filter-buttons {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.filter-btn {
  font-size: 0.75rem;
  padding: 0.3rem 0.7rem;
  border-radius: 4px;
  border: 1px solid #C8BDAA;
  background: #FFFDF9;
  color: #3B3125;
  transition: all 0.2s ease;
}

.filter-btn:hover {
  border-color: #B68D40;
}

.filter-btn.active {
  background: #B68D40;
  color: #FFF;
  border-color: #B68D40;
}

.filter-hint {
  font-size: 0.7rem;
  color: #7A6F60;
  margin-top: 0.6rem;
  font-style: italic;
  line-height: 1.35;
}

/* Details Column */
.passport-header {
  display: flex;
  gap: 0.8rem;
  align-items: center;
  margin-bottom: 0.75rem;
}

.inv-badge {
  font-family: var(--font-typewriter);
  font-size: 0.78rem;
  background: #EAE1D1;
  color: #4A3A29;
  padding: 0.2rem 0.6rem;
  border-radius: 3px;
  border: 1px dashed #B8A892;
  font-weight: bold;
}

.era-tag {
  font-size: 0.75rem;
  color: #8C6A28;
  font-weight: 600;
}

.exhibit-title {
  font-family: var(--font-serif-header);
  font-size: 1.6rem;
  font-weight: 600;
  color: #1F1B17;
  line-height: 1.25;
  margin-bottom: 0.4rem;
}

.exhibit-year {
  font-family: var(--font-serif-body);
  font-size: 0.92rem;
  color: #6B5B49;
  margin-bottom: 1.25rem;
}

.passport-table {
  background: #FAF7F0;
  border: 1px solid #E2D7C3;
  border-radius: 4px;
  padding: 0.8rem 1rem;
  margin-bottom: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  font-size: 0.85rem;
}

.p-row {
  display: flex;
  gap: 0.5rem;
}

.p-key {
  font-weight: 600;
  color: #4A3E31;
  width: 110px;
  flex-shrink: 0;
}

.p-val {
  color: #24201B;
}

.p-row.highlight {
  background: #F2EBDA;
  padding: 0.4rem;
  border-radius: 3px;
}

.p-row.highlight .p-val {
  color: #7A2424;
  font-weight: 500;
}

.exhibit-description-box {
  margin-bottom: 1.5rem;
}

.exhibit-description-box h4 {
  font-family: var(--font-serif-header);
  font-size: 1.05rem;
  color: #24201B;
  margin-bottom: 0.4rem;
}

.exhibit-description-box p {
  font-family: var(--font-serif-body);
  font-size: 0.9rem;
  line-height: 1.6;
  color: #4A4237;
}

.restoration-advice-box {
  background: #FDF9EE;
  border-left: 3px solid #B68D40;
  padding: 0.8rem 1rem;
  display: flex;
  gap: 0.75rem;
  font-size: 0.8rem;
  line-height: 1.45;
  color: #554530;
}

.advice-icon {
  font-size: 1.1rem;
}

@media (max-width: 800px) {
  .modal-grid {
    grid-template-columns: 1fr;
  }
  .modal-card {
    padding: 1.5rem;
  }
}
</style>

