<script setup lang="ts">
import { EXHIBITS, TIMELINE_EVENTS, getExhibit } from '@/data/museumData'
import type { PhotoFilterMode, ExhibitItem } from '@/types/museum'
import IntegratedSaintsAndShrines from '@/components/IntegratedSaintsAndShrines.vue'
import IntegratedTempleTour from '@/components/IntegratedTempleTour.vue'

const props = defineProps<{
  filterMode: PhotoFilterMode
}>()

const emit = defineEmits<{
  (e: 'open-exhibit', exhibit: ExhibitItem): void
}>()

const pokrovExhibit = getExhibit('ex-pokrov-cathedral')
const svyatynyaExhibit = getExhibit('ex-svyatynya-kovcheg')
const kalnyshevskyExhibit = getExhibit('ex-kalnyshevsky')

function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
</script>

<template>
  <div class="concept-three-wrapper">
    <!-- Top Concept Identification Strip -->
    <div class="concept-meta-bar">
      <span class="badge">Концепт 3</span>
      <span class="concept-name">«Архивная Папка»</span>
      <span class="concept-desc">Тактильный крафт и опись фондов • Машинописные карточки • Архивные дела святых и храмов</span>
    </div>

    <!-- Main Archival Dossier Website -->
    <div class="folder-dossier">
      <!-- Header -->
      <header class="folder-header">
        <div class="header-logo-stamp">
          <span class="stamp-code">ДЕЛО № 14-УПЦ</span>
          <span class="stamp-sub">АРХИВ ЗАПОРОЖСКОЙ ЕПАРХИИ</span>
        </div>

        <nav class="folder-nav">
          <button class="f-nav-btn active" @click="scrollToSection('c3-hero')">Титульный лист</button>
          <button class="f-nav-btn" @click="scrollToSection('c3-inventory')">Опись фондов</button>
          <button class="f-nav-btn" @click="scrollToSection('temples')">Маршрут по храмам</button>
          <button class="f-nav-btn" @click="scrollToSection('shrines')">Святыни</button>
          <button class="f-nav-btn" @click="scrollToSection('saints')">Дела святых</button>
          <button class="f-nav-btn" @click="scrollToSection('visit')">Читальный зал</button>
        </nav>

        <div class="top-seal-tag">ФОНД ХРАНЕНИЯ</div>
      </header>

      <!-- HERO DOSSIER -->
      <section id="c3-hero" class="dossier-hero">
        <div class="dossier-hero-left">
          <span class="typewriter-tag">УЧЕТНАЯ КАРТОЧКА МУЗЕЯ • Г. ЗАПОРОЖЬЕ</span>
          <h1 class="archival-main-title">Музей истории Запорожской епархии УПЦ</h1>
          <p class="archival-subtitle">
            Систематизированное собрание фотодокументов, описей разрушенных и воссозданных соборов, дел о прославлении местночтимых святых и путеводитель паломника.
          </p>

          <div class="dossier-typewriter-box">
            <div class="tw-row"><span>ФОНДОДЕРЖАТЕЛЬ:</span><strong>Запорожское епархиальное управление УПЦ</strong></div>
            <div class="tw-row"><span>ХРОНОЛОГИЯ:</span><strong>1775 г. — настоящее время</strong></div>
            <div class="tw-row"><span>РАЗДЕЛЫ:</span><strong>Соборы • Обители • Святыни • Новомученики</strong></div>
          </div>

          <div class="hero-btns">
            <button class="archive-btn-dark" @click="scrollToSection('temples')">
              Открыть маршрутный лист храмов →
            </button>
            <button class="archive-btn-light" @click="scrollToSection('saints')">
              Читать жития святых
            </button>
          </div>
        </div>

        <!-- Pinned Real Eparchy Photos -->
        <div class="dossier-hero-right">
          <div class="pinned-photo-card tilt-left" @click="emit('open-exhibit', pokrovExhibit)">
            <div class="brass-pin"></div>
            <img :src="pokrovExhibit.imageUrl" :alt="pokrovExhibit.title" :class="['pinned-img', `filter-${props.filterMode}`]" />
            <div class="pinned-caption">
              <span class="p-inv">{{ pokrovExhibit.invNumber }}</span>
              <strong>{{ pokrovExhibit.title }}</strong>
            </div>
          </div>

          <div class="pinned-photo-card tilt-right" @click="emit('open-exhibit', svyatynyaExhibit)">
            <div class="brass-pin"></div>
            <img :src="svyatynyaExhibit.imageUrl" :alt="svyatynyaExhibit.title" :class="['pinned-img', `filter-${props.filterMode}`]" />
            <div class="pinned-caption">
              <span class="p-inv">{{ svyatynyaExhibit.invNumber }}</span>
              <strong>{{ svyatynyaExhibit.title }}</strong>
            </div>
          </div>
        </div>
      </section>

      <!-- INVENTORY & TIMELINE TABLE -->
      <section id="c3-inventory" class="inventory-section">
        <div class="inv-header">
          <span class="typewriter-tag">ОПИСЬ № 1 • ХРОНИКА И ЭКСПОНАТЫ</span>
          <h2 class="inv-heading">Архивная ведомость ключевых событий и фондов</h2>
        </div>

        <div class="inventory-two-col">
          <!-- Left: Chronicle Ledger -->
          <div class="ledger-box">
            <div v-for="ev in TIMELINE_EVENTS" :key="ev.id" class="ledger-row">
              <span class="ledger-date">{{ ev.dateStr }}</span>
              <div class="ledger-body">
                <strong>{{ ev.title }}</strong>
                <p>{{ ev.description }}</p>
              </div>
            </div>
          </div>

          <!-- Right: Pinned Cards Grid -->
          <div class="cards-inventory-grid">
            <div
              v-for="ex in EXHIBITS.slice(0, 4)"
              :key="ex.id"
              class="inv-photo-card"
              @click="emit('open-exhibit', ex)"
            >
              <img :src="ex.imageUrl" :alt="ex.title" :class="['inv-img', `filter-${props.filterMode}`]" />
              <div class="inv-card-meta">
                <span class="inv-code">{{ ex.invNumber }}</span>
                <h4>{{ ex.title }}</h4>
              </div>
            </div>

            <div class="inv-photo-card wide-card" @click="emit('open-exhibit', kalnyshevskyExhibit)">
              <img :src="kalnyshevskyExhibit.imageUrl" :alt="kalnyshevskyExhibit.title" :class="['inv-img', `filter-${props.filterMode}`]" />
              <div class="inv-card-meta">
                <span class="inv-code">{{ kalnyshevskyExhibit.invNumber }}</span>
                <h4>{{ kalnyshevskyExhibit.title }}</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- INTEGRATED TEMPLE TOUR -->
      <IntegratedTempleTour variant="archive" :filter-mode="props.filterMode" />

      <!-- INTEGRATED SHRINES, SAINTS & VISIT -->
      <IntegratedSaintsAndShrines variant="archive" :filter-mode="props.filterMode" />

      <!-- Archival Footer -->
      <footer class="archive-footer">
        <div>
          <strong>АРХИВ И МУЗЕЙ ЗАПОРОЖСКОЙ ЕПАРХИИ УПЦ</strong>
          <p>г. Запорожье, пр. Соборный, 37 • Читальный зал и экспозиция: Вт–Вс 09:00–17:00</p>
        </div>
        <div class="archive-stamp-footer">ПРОВЕРЕНО • ХРАНИТЬ ПОСТОЯННО</div>
      </footer>
    </div>
  </div>
</template>

<style scoped>
.concept-three-wrapper {
  background: #d8ccb8;
  padding: 0 1rem 3rem 1rem;
  width: 100%;
  overflow-x: hidden;
  font-family: 'PT Serif', serif;
  color: #2b211a;
}

.concept-meta-bar {
  max-width: 1260px;
  margin: 0 auto;
  padding: 0.9rem 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.9rem;
  flex-wrap: wrap;
  font-family: 'Inter', sans-serif;
  font-size: 0.82rem;
}

.badge {
  background: #8b3a2b;
  color: #fff;
  padding: 0.22rem 0.65rem;
  font-family: 'Courier Prime', monospace;
  font-weight: 700;
}

.concept-name {
  font-weight: 700;
}

.concept-desc {
  color: #544538;
}

.folder-dossier {
  max-width: 1220px;
  width: 100%;
  margin: 0 auto;
  background: #ede4d3;
  border: 2px solid #bfa888;
  box-shadow: 8px 12px 0 rgba(43, 33, 26, 0.16);
  padding: 0 2.25rem 2.5rem 2.25rem;
  display: flex;
  flex-direction: column;
  gap: 3rem;
}

.folder-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 1.3rem 0;
  border-bottom: 2px dashed #9d8b74;
  flex-wrap: wrap;
}

.header-logo-stamp {
  display: flex;
  flex-direction: column;
}

.stamp-code {
  font-family: 'Courier Prime', monospace;
  font-weight: 700;
  font-size: 0.9rem;
  color: #8b3a2b;
  border: 2px solid #8b3a2b;
  padding: 0.15rem 0.55rem;
  display: inline-block;
  width: fit-content;
}

.stamp-sub {
  font-family: 'Courier Prime', monospace;
  font-size: 0.68rem;
  margin-top: 0.25rem;
  color: #5a4a3c;
}

.folder-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.f-nav-btn {
  font-family: 'Courier Prime', monospace;
  font-size: 0.8rem;
  background: #f6f0e4;
  border: 1px solid #bfa888;
  color: #2b211a;
  padding: 0.4rem 0.75rem;
  cursor: pointer;
}

.f-nav-btn:hover,
.f-nav-btn.active {
  background: #2b211a;
  color: #f6f0e4;
}

.top-seal-tag {
  font-family: 'Courier Prime', monospace;
  font-size: 0.74rem;
  font-weight: 700;
  color: #5a4a3c;
  border: 1px dashed #8a7b66;
  padding: 0.3rem 0.65rem;
}

/* Hero */
.dossier-hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2.5rem;
  align-items: center;
}

.typewriter-tag {
  font-family: 'Courier Prime', monospace;
  font-size: 0.74rem;
  font-weight: 700;
  color: #8b3a2b;
  letter-spacing: 0.08em;
  display: block;
  margin-bottom: 0.55rem;
}

.archival-main-title {
  font-size: 2.35rem;
  line-height: 1.15;
  margin: 0 0 0.9rem 0;
  color: #1f1712;
}

.archival-subtitle {
  font-size: 1rem;
  line-height: 1.6;
  color: #46382d;
  margin: 0 0 1.25rem 0;
}

.dossier-typewriter-box {
  background: #f9f5eb;
  border: 1px solid #bfa888;
  padding: 0.9rem 1rem;
  margin-bottom: 1.3rem;
  font-family: 'Courier Prime', monospace;
  font-size: 0.8rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.tw-row {
  display: flex;
  justify-content: space-between;
  gap: 0.8rem;
  border-bottom: 1px dotted #d4c4a8;
  padding-bottom: 0.2rem;
}

.tw-row span {
  color: #7c3a27;
}

.hero-btns {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
}

.archive-btn-dark {
  font-family: 'Courier Prime', monospace;
  background: #2b211a;
  color: #f9f5eb;
  border: none;
  padding: 0.75rem 1.2rem;
  cursor: pointer;
  font-size: 0.84rem;
  font-weight: 700;
}

.archive-btn-light {
  font-family: 'Courier Prime', monospace;
  background: #f9f5eb;
  color: #2b211a;
  border: 1px solid #2b211a;
  padding: 0.75rem 1.2rem;
  cursor: pointer;
  font-size: 0.84rem;
  font-weight: 700;
}

.dossier-hero-right {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.2rem;
  align-items: start;
}

.pinned-photo-card {
  position: relative;
  background: #fffdf8;
  padding: 0.7rem 0.7rem 1rem 0.7rem;
  border: 1px solid #cbb89d;
  box-shadow: 4px 6px 14px rgba(43, 33, 26, 0.16);
  cursor: pointer;
  transition: transform 0.2s;
}

.tilt-left { transform: rotate(-1.5deg); }
.tilt-right { transform: rotate(1.5deg); margin-top: 1.4rem; }

.pinned-photo-card:hover {
  transform: rotate(0deg) translateY(-3px);
}

.brass-pin {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, #f5d77f, #9e7315);
  border: 1px solid #6e4f0a;
  margin: 0 auto 0.45rem auto;
}

.pinned-img {
  width: 100%;
  height: 220px;
  object-fit: cover;
  display: block;
}

.pinned-caption {
  padding-top: 0.55rem;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.p-inv {
  font-family: 'Courier Prime', monospace;
  font-size: 0.7rem;
  color: #8b3a2b;
}

.pinned-caption strong {
  font-size: 0.86rem;
  line-height: 1.3;
}

/* Inventory */
.inv-heading {
  font-size: 1.55rem;
  margin: 0 0 1.3rem 0;
}

.inventory-two-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  align-items: start;
}

.ledger-box {
  background: #f9f5eb;
  border: 1px solid #bfa888;
  padding: 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.ledger-row {
  display: grid;
  grid-template-columns: 105px 1fr;
  gap: 0.8rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px dashed #d4c4a8;
}

.ledger-row:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.ledger-date {
  font-family: 'Courier Prime', monospace;
  font-weight: 700;
  font-size: 0.82rem;
  color: #8b3a2b;
}

.ledger-body strong {
  display: block;
  font-size: 0.94rem;
  margin-bottom: 0.2rem;
}

.ledger-body p {
  margin: 0;
  font-size: 0.84rem;
  line-height: 1.45;
  color: #4a3c31;
}

.cards-inventory-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

.inv-photo-card {
  background: #f9f5eb;
  border: 1px solid #bfa888;
  cursor: pointer;
  overflow: hidden;
  box-shadow: 3px 4px 0 rgba(58, 42, 28, 0.12);
}

.wide-card {
  grid-column: span 2;
}

.inv-img {
  width: 100%;
  height: 135px;
  object-fit: cover;
  display: block;
}

.inv-card-meta {
  padding: 0.65rem 0.75rem;
}

.inv-code {
  font-family: 'Courier Prime', monospace;
  font-size: 0.68rem;
  color: #8b3a2b;
}

.inv-card-meta h4 {
  margin: 0.2rem 0 0 0;
  font-size: 0.86rem;
  line-height: 1.3;
}

/* Footer */
.archive-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  padding-top: 1.5rem;
  border-top: 2px dashed #9d8b74;
  font-size: 0.84rem;
}

.archive-footer p {
  margin: 0.25rem 0 0 0;
  color: #544538;
}

.archive-stamp-footer {
  font-family: 'Courier Prime', monospace;
  font-weight: 700;
  color: #8b3a2b;
  border: 2px solid #8b3a2b;
  padding: 0.35rem 0.75rem;
}

/* Filters */
.filter-sepia { filter: sepia(0.75) contrast(1.06) brightness(0.95); }
.filter-bw { filter: grayscale(1) contrast(1.18) brightness(0.96); }
.filter-vintage { filter: sepia(0.35) saturate(0.85) contrast(1.05); }
.filter-natural { filter: none; }

@media (max-width: 960px) {
  .folder-dossier { padding: 0 1.25rem 2rem 1.25rem; }
  .dossier-hero, .inventory-two-col { grid-template-columns: 1fr; }
  .dossier-hero-right { grid-template-columns: 1fr; }
  .tilt-right { margin-top: 0; }
}
</style>
