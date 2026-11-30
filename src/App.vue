<script setup lang="ts">
import { ref } from 'vue'
import type { ConceptType, PhotoFilterMode, ExhibitItem } from '@/types/museum'
import OrthodoxCross from '@/components/OrthodoxCross.vue'
import ConceptOneChronicle from '@/components/ConceptOneChronicle.vue'
import ConceptTwoSilenceLight from '@/components/ConceptTwoSilenceLight.vue'
import ConceptThreeArchivalFolder from '@/components/ConceptThreeArchivalFolder.vue'
import GalleryExhibitionWall from '@/components/GalleryExhibitionWall.vue'
import ExhibitModal from '@/components/ExhibitModal.vue'
import ConceptInfoDrawer from '@/components/ConceptInfoDrawer.vue'

const currentConcept = ref<ConceptType>('gallery')
const currentFilter = ref<PhotoFilterMode>('natural')
const selectedExhibit = ref<ExhibitItem | null>(null)
const isInfoOpen = ref(false)

function handleOpenExhibit(exhibit: ExhibitItem) {
  selectedExhibit.value = exhibit
}

function handleCloseExhibit() {
  selectedExhibit.value = null
}

function handleFilterChange(mode: PhotoFilterMode) {
  currentFilter.value = mode
}

function selectConcept(concept: ConceptType) {
  currentConcept.value = concept
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <div class="app-container">
    <!-- Top Global Sticky Control Bar -->
    <header class="global-top-bar">
      <div class="top-bar-inner">
        <!-- Logo / Title with Orthodox Cross -->
        <div class="brand-area" @click="selectConcept('gallery')" title="На главный выставочный стенд">
          <div class="brand-cross">
            <OrthodoxCross :size="24" color="#D4AF37" :glow="true" />
          </div>
          <div class="brand-text">
            <span class="brand-title">МУЗЕЙ ЗАПОРОЖСКОЙ ЕПАРХИИ</span>
            <span class="brand-sub">Украинская Православная Церковь</span>
          </div>
        </div>

        <!-- Concept Switcher -->
        <nav class="concept-switcher">
          <button 
            :class="['concept-tab-btn', { active: currentConcept === 'gallery' }]"
            @click="selectConcept('gallery')"
          >
            <span class="btn-icon">🖼️</span>
            <span class="btn-text">3 макета на стенде</span>
          </button>

          <button 
            :class="['concept-tab-btn', { active: currentConcept === 'concept-1' }]"
            @click="selectConcept('concept-1')"
          >
            <span class="btn-icon">🏛️</span>
            <span class="btn-text">1. Летопись и Камень</span>
          </button>

          <button 
            :class="['concept-tab-btn', { active: currentConcept === 'concept-2' }]"
            @click="selectConcept('concept-2')"
          >
            <span class="btn-icon">✨</span>
            <span class="btn-text">2. Тишина и Свет</span>
          </button>

          <button 
            :class="['concept-tab-btn', { active: currentConcept === 'concept-3' }]"
            @click="selectConcept('concept-3')"
          >
            <span class="btn-icon">📁</span>
            <span class="btn-text">3. Архивная Папка</span>
          </button>
        </nav>

        <!-- Right Quick Actions: Filter & Guide -->
        <div class="global-actions">
          <!-- Photo filter selector -->
          <div class="filter-dropdown-wrap">
            <span class="filter-title">Фильтр фото:</span>
            <select 
              v-model="currentFilter" 
              class="filter-select"
              title="Единый тон для разнородных фотографий"
            >
              <option value="sepia">Сепия (архив)</option>
              <option value="bw">Ч/Б контраст</option>
              <option value="vintage">Патина</option>
              <option value="natural">Оригинал</option>
            </select>
          </div>

          <!-- Info Guide Button -->
          <button 
            class="guide-open-btn" 
            @click="isInfoOpen = true"
            title="Советы по работе с плохими фотографиями"
          >
            <span class="guide-icon">💡</span>
            <span class="guide-btn-text">Рекомендации</span>
          </button>
        </div>
      </div>
    </header>

    <!-- Main Dynamic Content -->
    <main class="main-content-viewport">
      <GalleryExhibitionWall 
        v-if="currentConcept === 'gallery'" 
        @select-concept="selectConcept" 
      />

      <ConceptOneChronicle 
        v-else-if="currentConcept === 'concept-1'" 
        :filter-mode="currentFilter"
        @open-exhibit="handleOpenExhibit"
      />

      <ConceptTwoSilenceLight 
        v-else-if="currentConcept === 'concept-2'" 
        :filter-mode="currentFilter"
        @open-exhibit="handleOpenExhibit"
      />

      <ConceptThreeArchivalFolder 
        v-else-if="currentConcept === 'concept-3'" 
        :filter-mode="currentFilter"
        @open-exhibit="handleOpenExhibit"
      />
    </main>

    <!-- Modal for Detailed Archival Inspection -->
    <ExhibitModal 
      :exhibit="selectedExhibit" 
      :current-filter="currentFilter"
      @close="handleCloseExhibit"
      @change-filter="handleFilterChange"
    />

    <!-- Guide Drawer -->
    <ConceptInfoDrawer 
      :is-open="isInfoOpen" 
      @close="isInfoOpen = false" 
    />
  </div>
</template>

<style scoped>
.app-container {
  min-height: 100vh;
  width: 100%;
  max-width: 100%;
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
  background: #151619;
}

/* Global Top Bar */
.global-top-bar {
  position: sticky;
  top: 0;
  z-index: 500;
  background: #111215;
  border-bottom: 1px solid #2B2F38;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
}

.top-bar-inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0.65rem 1.25rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.65rem 1rem;
}

/* Brand */
.brand-area {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  flex-shrink: 0;
}

.brand-icon {
  font-size: 1.6rem;
  color: #D4AF37;
}

.brand-text {
  display: flex;
  flex-direction: column;
}

.brand-title {
  font-family: var(--font-serif-header);
  font-size: 0.95rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: #FFFFFF;
}

.brand-sub {
  font-size: 0.7rem;
  color: #9CA3AF;
}

/* Concept Switcher Tabs */
.concept-switcher {
  display: flex;
  flex-wrap: wrap;
  background: #1F2228;
  padding: 0.25rem;
  border-radius: 8px;
  border: 1px solid #333842;
  gap: 0.25rem;
  max-width: 100%;
}

.concept-tab-btn {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.4rem 0.7rem;
  border-radius: 6px;
  font-size: 0.78rem;
  font-weight: 500;
  color: #9CA3AF;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.concept-tab-btn:hover {
  color: #FFFFFF;
  background: rgba(255, 255, 255, 0.05);
}

.concept-tab-btn.active {
  background: #D4AF37;
  color: #121316;
  font-weight: 600;
  box-shadow: 0 2px 8px rgba(212, 175, 55, 0.3);
}

.btn-icon {
  font-size: 0.95rem;
}

/* Global Actions */
.global-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-shrink: 0;
}

.filter-dropdown-wrap {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.78rem;
  color: #9CA3AF;
}

.filter-select {
  background: #1F2228;
  border: 1px solid #3A404D;
  color: #E5E7EB;
  font-size: 0.78rem;
  padding: 0.35rem 0.6rem;
  border-radius: 5px;
  cursor: pointer;
}

.filter-select:focus {
  outline: none;
  border-color: #D4AF37;
}

.guide-open-btn {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  background: rgba(212, 175, 55, 0.15);
  border: 1px solid rgba(212, 175, 55, 0.4);
  color: #D4AF37;
  font-size: 0.8rem;
  font-weight: 600;
  padding: 0.4rem 0.75rem;
  border-radius: 6px;
  transition: all 0.2s ease;
}

.guide-open-btn:hover {
  background: rgba(212, 175, 55, 0.25);
  border-color: #D4AF37;
}

/* Viewport */
.main-content-viewport {
  flex: 1;
  display: flex;
  flex-direction: column;
}

@media (max-width: 1024px) {
  .top-bar-inner {
    flex-direction: column;
    align-items: stretch;
    gap: 0.75rem;
  }
  .concept-switcher {
    overflow-x: auto;
  }
  .global-actions {
    justify-content: space-between;
  }
}
</style>
