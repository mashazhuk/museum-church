<script setup lang="ts">
import { EXHIBITS, EPARCHY_HIERARCHS, getExhibit } from '@/data/museumData'
import type { PhotoFilterMode, ExhibitItem } from '@/types/museum'
import OrthodoxCross from '@/components/OrthodoxCross.vue'
import IntegratedSaintsAndShrines from '@/components/IntegratedSaintsAndShrines.vue'
import IntegratedTempleTour from '@/components/IntegratedTempleTour.vue'

const props = defineProps<{
  filterMode: PhotoFilterMode
}>()

const emit = defineEmits<{
  (e: 'open-exhibit', exhibit: ExhibitItem): void
}>()

const cathedralExhibit = getExhibit('ex-standrew-cathedral')
const monasteryExhibit = getExhibit('ex-monastery-view')
const svyatynyaExhibit = getExhibit('ex-svyatynya-kovcheg')

function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
</script>

<template>
  <div class="concept-two-wrapper">
    <!-- Top Concept Identification Strip -->
    <div class="concept-meta-bar">
      <span class="badge">Концепт 2</span>
      <span class="concept-name">«Тишина и Свет»</span>
      <span class="concept-desc">Светоносный минимализм • Органическая композиция • Современный музейный журнал</span>
    </div>

    <!-- Main Clean Museum Website Canvas -->
    <div class="light-canvas">
      <!-- Header -->
      <header class="light-header">
        <div class="brand-group">
          <OrthodoxCross :size="24" color="#2f4538" :glow="false" />
          <div class="brand-labels">
            <span class="brand-main">Музей Запорожской епархии</span>
            <span class="brand-sub">Украинская Православная Церковь</span>
          </div>
        </div>

        <nav class="light-nav">
          <button class="nav-pill active" @click="scrollToSection('c2-hero')">Главная</button>
          <button class="nav-pill" @click="scrollToSection('c2-collection')">Экспозиция</button>
          <button class="nav-pill" @click="scrollToSection('temples')">Экскурсия по храмам</button>
          <button class="nav-pill" @click="scrollToSection('shrines')">Святыни</button>
          <button class="nav-pill" @click="scrollToSection('saints')">Жития святых</button>
          <button class="nav-pill" @click="scrollToSection('visit')">Посещение</button>
        </nav>
      </header>

      <!-- Editorial Hero -->
      <section id="c2-hero" class="editorial-hero">
        <div class="hero-copy">
          <span class="eyebrow">ЦЕРКОВНО-ИСТОРИЧЕСКИЙ ПОРТАЛ</span>
          <h1 class="light-title">Свет веры и память поколений Запорожского края</h1>
          <p class="light-subtitle">
            Пространство тишины, где соборы старого Александровска, святыни монастырей и жития местночтимых подвижников соединяются в живую летопись епархии.
          </p>
          <div class="hero-cta-row">
            <button class="cta-solid" @click="scrollToSection('temples')">
              Маршрут по храмам епархии →
            </button>
            <button class="cta-outline" @click="scrollToSection('shrines')">
              Смотреть святыни
            </button>
          </div>
        </div>

        <!-- Organic Arch & Pebble Collage with Real Eparchy Photos -->
        <div class="hero-organic-collage">
          <div
            class="arch-photo-card"
            @click="emit('open-exhibit', cathedralExhibit)"
            title="Открыть описание собора"
          >
            <img
              :src="cathedralExhibit.imageUrl"
              :alt="cathedralExhibit.title"
              :class="['arch-img', `filter-${props.filterMode}`]"
            />
            <span class="arch-label">{{ cathedralExhibit.title }}</span>
          </div>

          <div class="side-pebbles">
            <div
              class="pebble-card"
              @click="emit('open-exhibit', monasteryExhibit)"
            >
              <img
                :src="monasteryExhibit.imageUrl"
                :alt="monasteryExhibit.title"
                :class="['pebble-img', `filter-${props.filterMode}`]"
              />
              <span class="pebble-caption">Свято-Николаевская обитель</span>
            </div>

            <div
              class="pebble-card"
              @click="emit('open-exhibit', svyatynyaExhibit)"
            >
              <img
                :src="svyatynyaExhibit.imageUrl"
                :alt="svyatynyaExhibit.title"
                :class="['pebble-img', `filter-${props.filterMode}`]"
              />
              <span class="pebble-caption">Встреча ковчега со святынями</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Curated Collection & Hierarchs -->
      <section id="c2-collection" class="collection-section">
        <div class="collection-head">
          <span class="eyebrow">ИЗБРАННЫЕ ФОНДЫ И АРХИПАСТЫРИ</span>
          <h2 class="section-title">Хранители духовного наследия епархии</h2>
        </div>

        <div class="hierarchs-trio">
          <div v-for="h in EPARCHY_HIERARCHS" :key="h.id" class="hierarch-editorial-card">
            <div class="h-img-wrap">
              <img :src="h.imageUrl" :alt="h.name" :class="['h-img', `filter-${props.filterMode}`]" />
            </div>
            <div class="h-card-body">
              <span class="h-dates">{{ h.yearsOfService }}</span>
              <h3>{{ h.name }}</h3>
              <p class="h-role">{{ h.title }}</p>
              <p class="h-bio">{{ h.biography }}</p>
            </div>
          </div>
        </div>

        <div class="exhibits-ribbon">
          <div
            v-for="ex in EXHIBITS.slice(0, 3)"
            :key="ex.id"
            class="ribbon-item"
            @click="emit('open-exhibit', ex)"
          >
            <img :src="ex.imageUrl" :alt="ex.title" :class="['ribbon-img', `filter-${props.filterMode}`]" />
            <div class="ribbon-text">
              <span class="r-era">{{ ex.era }}</span>
              <h4>{{ ex.title }}</h4>
            </div>
          </div>
        </div>
      </section>

      <!-- INTEGRATED TEMPLE TOUR -->
      <IntegratedTempleTour variant="silence" :filter-mode="props.filterMode" />

      <!-- INTEGRATED SHRINES, SAINTS & VISIT -->
      <IntegratedSaintsAndShrines variant="silence" :filter-mode="props.filterMode" />

      <!-- Minimalist Editorial Footer -->
      <footer class="light-footer">
        <div class="footer-left">
          <div class="brand-group">
            <OrthodoxCross :size="20" color="#c5a059" />
            <strong>Музей Запорожской епархии УПЦ</strong>
          </div>
          <p>г. Запорожье, проспект Соборный, 37 • Вт–Вс 09:00–17:00</p>
        </div>
        <div class="footer-links">
          <a @click="scrollToSection('temples')">Экскурсия по храмам</a>
          <a @click="scrollToSection('shrines')">Святыни</a>
          <a @click="scrollToSection('saints')">Жития святых</a>
          <a @click="scrollToSection('visit')">Запись на посещение</a>
        </div>
      </footer>
    </div>
  </div>
</template>

<style scoped>
.concept-two-wrapper {
  background: #f1efe9;
  padding: 0 1rem 3rem 1rem;
  width: 100%;
  overflow-x: hidden;
  font-family: 'Inter', sans-serif;
  color: #2d3436;
}

.concept-meta-bar {
  max-width: 1260px;
  margin: 0 auto;
  padding: 0.9rem 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.9rem;
  flex-wrap: wrap;
  font-size: 0.82rem;
}

.badge {
  background: #2f4538;
  color: #fff;
  padding: 0.22rem 0.7rem;
  border-radius: 50px;
  font-weight: 600;
}

.concept-name {
  font-weight: 700;
}

.concept-desc {
  color: #636e72;
}

.light-canvas {
  max-width: 1220px;
  width: 100%;
  margin: 0 auto;
  background: #faf9f6;
  border: 1px solid #e6e2d8;
  border-radius: 20px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.06);
  padding: 0 2.25rem 2.5rem 2.25rem;
  display: flex;
  flex-direction: column;
  gap: 3.5rem;
}

.light-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.5rem;
  padding: 1.5rem 0;
  border-bottom: 1px solid #ebe8e0;
  flex-wrap: wrap;
}

.brand-group {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.brand-labels {
  display: flex;
  flex-direction: column;
}

.brand-main {
  font-family: 'Playfair Display', serif;
  font-size: 1.1rem;
  font-weight: 600;
  color: #1f2724;
}

.brand-sub {
  font-size: 0.72rem;
  color: #7a8b82;
}

.light-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.nav-pill {
  background: transparent;
  border: none;
  padding: 0.45rem 0.9rem;
  border-radius: 50px;
  font-size: 0.84rem;
  color: #555e5a;
  cursor: pointer;
  transition: all 0.2s;
}

.nav-pill:hover,
.nav-pill.active {
  background: #eef2ef;
  color: #2f4538;
  font-weight: 600;
}

/* Hero */
.editorial-hero {
  display: grid;
  grid-template-columns: 1fr 1.05fr;
  gap: 3rem;
  align-items: center;
}

.eyebrow {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #7a8b82;
  margin-bottom: 0.7rem;
}

.light-title {
  font-family: 'Playfair Display', serif;
  font-weight: 500;
  font-size: 2.6rem;
  line-height: 1.18;
  margin: 0 0 1rem 0;
  color: #1f2724;
}

.light-subtitle {
  font-size: 1.02rem;
  line-height: 1.65;
  color: #555e5a;
  margin: 0 0 1.6rem 0;
}

.hero-cta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
}

.cta-solid {
  background: #2f4538;
  color: #fff;
  border: none;
  padding: 0.8rem 1.45rem;
  border-radius: 50px;
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
}

.cta-outline {
  background: #fff;
  color: #2f4538;
  border: 1px solid #cfd6d2;
  padding: 0.8rem 1.35rem;
  border-radius: 50px;
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
}

.hero-organic-collage {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 1.2rem;
  align-items: stretch;
}

.arch-photo-card {
  position: relative;
  border-radius: 140px 140px 16px 16px;
  overflow: hidden;
  cursor: pointer;
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.08);
}

.arch-img {
  width: 100%;
  height: 390px;
  object-fit: cover;
  display: block;
}

.arch-label {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 0.85rem 1rem;
  background: linear-gradient(transparent, rgba(20, 30, 24, 0.82));
  color: #fff;
  font-size: 0.84rem;
  font-weight: 600;
}

.side-pebbles {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.pebble-card {
  position: relative;
  border-radius: 24px;
  overflow: hidden;
  cursor: pointer;
  flex: 1;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
}

.pebble-img {
  width: 100%;
  height: 185px;
  object-fit: cover;
  display: block;
}

.pebble-caption {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 0.6rem 0.85rem;
  background: linear-gradient(transparent, rgba(20, 30, 24, 0.8));
  color: #fff;
  font-size: 0.78rem;
  font-weight: 600;
}

/* Collection & Hierarchs */
.section-title {
  font-family: 'Playfair Display', serif;
  font-weight: 500;
  font-size: 1.65rem;
  margin: 0 0 1.4rem 0;
  color: #1f2724;
}

.hierarchs-trio {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.4rem;
  margin-bottom: 1.5rem;
}

.hierarch-editorial-card {
  background: #fff;
  border: 1px solid #ebe8e0;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.03);
}

.h-img {
  width: 100%;
  height: 210px;
  object-fit: cover;
  display: block;
}

.h-card-body {
  padding: 1.2rem;
}

.h-dates {
  font-size: 0.72rem;
  font-weight: 700;
  color: #c5a059;
}

.h-card-body h3 {
  font-family: 'Playfair Display', serif;
  font-size: 1.12rem;
  margin: 0.25rem 0;
}

.h-role {
  font-size: 0.8rem;
  color: #7a8b82;
  margin: 0 0 0.55rem 0;
}

.h-bio {
  font-size: 0.86rem;
  line-height: 1.5;
  color: #4a524e;
  margin: 0;
}

.exhibits-ribbon {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.2rem;
}

.ribbon-item {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  background: #fff;
  border: 1px solid #ebe8e0;
  border-radius: 14px;
  padding: 0.75rem;
  cursor: pointer;
  transition: transform 0.2s;
}

.ribbon-item:hover {
  transform: translateY(-2px);
}

.ribbon-img {
  width: 78px;
  height: 78px;
  object-fit: cover;
  border-radius: 10px;
  flex-shrink: 0;
}

.r-era {
  font-size: 0.7rem;
  color: #7a8b82;
  font-weight: 600;
}

.ribbon-text h4 {
  margin: 0.2rem 0 0 0;
  font-size: 0.9rem;
  line-height: 1.3;
}

/* Footer */
.light-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.5rem;
  padding-top: 2rem;
  border-top: 1px solid #ebe8e0;
  font-size: 0.86rem;
}

.footer-left p {
  margin: 0.35rem 0 0 0;
  color: #7a8b82;
}

.footer-links {
  display: flex;
  gap: 1.2rem;
  flex-wrap: wrap;
}

.footer-links a {
  color: #2f4538;
  cursor: pointer;
  font-weight: 500;
}

/* Filters */
.filter-sepia { filter: sepia(0.75) contrast(1.06) brightness(0.95); }
.filter-bw { filter: grayscale(1) contrast(1.18) brightness(0.96); }
.filter-vintage { filter: sepia(0.35) saturate(0.85) contrast(1.05); }
.filter-natural { filter: none; }

@media (max-width: 960px) {
  .light-canvas { padding: 0 1.25rem 2rem 1.25rem; }
  .editorial-hero, .hero-organic-collage, .hierarchs-trio, .exhibits-ribbon { grid-template-columns: 1fr; }
}
</style>
