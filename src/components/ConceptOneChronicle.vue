<script setup lang="ts">
import { ref } from 'vue'
import { TIMELINE_EVENTS, EXHIBITS, EPARCHY_HIERARCHS, getExhibit } from '@/data/museumData'
import type { PhotoFilterMode, ExhibitItem, TimelineEvent } from '@/types/museum'
import OrthodoxCross from '@/components/OrthodoxCross.vue'
import IntegratedSaintsAndShrines from '@/components/IntegratedSaintsAndShrines.vue'
import IntegratedTempleTour from '@/components/IntegratedTempleTour.vue'

const props = defineProps<{
  filterMode: PhotoFilterMode
}>()

const emit = defineEmits<{
  (e: 'open-exhibit', exhibit: ExhibitItem): void
}>()

const activeTimelineId = ref<string>('t-1894')
const heroCathedral = getExhibit('ex-pokrov-cathedral')
const featuredNovomucheniki = getExhibit('ex-novomucheniki')

function selectTimeline(item: TimelineEvent) {
  activeTimelineId.value = item.id
}

function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
</script>

<template>
  <div class="concept-one-wrapper">
    <!-- Top Concept Identification Strip -->
    <div class="concept-meta-bar">
      <span class="badge">Концепт 1</span>
      <span class="concept-name">«Летопись и Камень»</span>
      <span class="concept-desc">Классический музейно-академический портал • Паспарту • Хронологическая летопись • Золотая охра</span>
    </div>

    <!-- Realistic Full Website Frame -->
    <div class="board-frame">
      <!-- Realistic Website Header -->
      <header class="site-header">
        <div class="site-brand">
          <OrthodoxCross :size="28" color="#8c6b32" :glow="false" />
          <div class="site-brand-text">
            <span class="site-brand-title">Церковно-исторический музей</span>
            <span class="site-brand-sub">Запорожская и Мелитопольская епархия УПЦ</span>
          </div>
        </div>

        <nav class="site-nav">
          <button class="nav-link active" @click="scrollToSection('c1-hero')">Главная</button>
          <button class="nav-link" @click="scrollToSection('c1-chronicle')">Летопись</button>
          <button class="nav-link" @click="scrollToSection('shrines')">Святыни</button>
          <button class="nav-link" @click="scrollToSection('saints')">Жития святых</button>
          <button class="nav-link" @click="scrollToSection('temples')">Экскурсия по храмам</button>
          <button class="nav-link" @click="scrollToSection('visit')">Посещение</button>
        </nav>
      </header>

      <!-- HERO SECTION -->
      <section id="c1-hero" class="hero-section">
        <div class="hero-text-col">
          <span class="hero-eyebrow">ОСНОВАН ПО БЛАГОСЛОВЕНИЮ ЕПАРХИИ • Г. ЗАПОРОЖЬЕ</span>
          <h1 class="hero-title">Музей истории Запорожской епархии УПЦ</h1>
          <p class="hero-lead">
            Собрание подлинных свидетельств православной веры Приднепровья: от походных церквей Запорожской Сечи и каменного зодчества старого Александровска до подвига новомучеников XX века и возрождения соборов.
          </p>
          <div class="hero-actions">
            <button class="btn-primary" @click="scrollToSection('temples')">
              Начать экскурсию по храмам →
            </button>
            <button class="btn-secondary" @click="scrollToSection('saints')">
              Жития Запорожских святых
            </button>
          </div>

          <div class="hero-stats-row">
            <div class="stat-box">
              <span class="stat-num">1775</span>
              <span class="stat-label">Истоки летописи</span>
            </div>
            <div class="stat-box">
              <span class="stat-num">6</span>
              <span class="stat-label">Храмов и обителей в маршруте</span>
            </div>
            <div class="stat-box">
              <span class="stat-num">13/26 июня</span>
              <span class="stat-label">Собор Запорожских святых</span>
            </div>
          </div>
        </div>

        <div class="hero-media-col">
          <div
            class="passe-partout-card"
            @click="emit('open-exhibit', heroCathedral)"
            title="Нажмите для подробного просмотра"
          >
            <div class="embossed-border">
              <img
                :src="heroCathedral.imageUrl"
                :alt="heroCathedral.title"
                :class="['hero-photo', `filter-${props.filterMode}`]"
              />
              <div class="passe-caption">
                <strong>{{ heroCathedral.title }}</strong>
                <span>{{ heroCathedral.year }} • Нажмите для детального осмотра</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div class="gold-filigree-divider">
        <span class="line"></span>
        <span class="gem">◈</span>
        <span class="line"></span>
      </div>

      <!-- CHRONICLE & ARCHIPASTYRI -->
      <section id="c1-chronicle" class="chronicle-section">
        <div class="chronicle-grid">
          <!-- Left: Timeline -->
          <div class="timeline-col">
            <span class="col-eyebrow">ИСТОРИЧЕСКАЯ ХРОНИКА</span>
            <h2 class="col-heading">Летопись православия в Запорожском крае</h2>

            <div class="timeline-list">
              <div
                v-for="ev in TIMELINE_EVENTS"
                :key="ev.id"
                :class="['timeline-item', { active: activeTimelineId === ev.id }]"
                @click="selectTimeline(ev)"
              >
                <div class="t-year-badge">{{ ev.dateStr }}</div>
                <div class="t-content">
                  <h3 class="t-title">{{ ev.title }}</h3>
                  <p class="t-desc">{{ ev.description }}</p>
                  <span v-if="ev.significance" class="t-sig">{{ ev.significance }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Right: Hierarchs & Featured Exhibit -->
          <div class="hierarchs-col">
            <span class="col-eyebrow">АРХИПАСТЫРИ И ПРЕЕМСТВЕННОСТЬ</span>
            <h2 class="col-heading">Служители Запорожской кафедры</h2>

            <div class="hierarchs-stack">
              <div v-for="h in EPARCHY_HIERARCHS" :key="h.id" class="hierarch-card">
                <img
                  :src="h.imageUrl"
                  :alt="h.name"
                  :class="['hierarch-photo', `filter-${props.filterMode}`]"
                />
                <div class="hierarch-info">
                  <span class="h-years">{{ h.yearsOfService }}</span>
                  <h3 class="h-name">{{ h.name }}</h3>
                  <p class="h-title">{{ h.title }}</p>
                  <p class="h-bio">{{ h.biography }}</p>
                </div>
              </div>
            </div>

            <!-- Featured Liturgical Photo Card -->
            <div
              class="featured-archival-card"
              @click="emit('open-exhibit', featuredNovomucheniki)"
            >
              <img
                :src="featuredNovomucheniki.imageUrl"
                :alt="featuredNovomucheniki.title"
                :class="['featured-photo', `filter-${props.filterMode}`]"
              />
              <div class="featured-text">
                <span class="f-inv">{{ featuredNovomucheniki.invNumber }}</span>
                <h4>{{ featuredNovomucheniki.title }}</h4>
                <p>{{ featuredNovomucheniki.caption }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div class="gold-filigree-divider">
        <span class="line"></span>
        <span class="gem">☦</span>
        <span class="line"></span>
      </div>

      <!-- INTEGRATED TEMPLE TOUR -->
      <IntegratedTempleTour variant="chronicle" :filter-mode="props.filterMode" />

      <div class="gold-filigree-divider">
        <span class="line"></span>
        <span class="gem">◈</span>
        <span class="line"></span>
      </div>

      <!-- INTEGRATED SHRINES, SAINTS & VISIT -->
      <IntegratedSaintsAndShrines variant="chronicle" :filter-mode="props.filterMode" />

      <!-- EXHIBITS MINI GALLERY STRIP -->
      <section class="exhibits-strip-section">
        <div class="strip-head">
          <span class="col-eyebrow">ФОНДЫ МУЗЕЯ</span>
          <h2 class="col-heading">Фотоархив и фондовые экспонаты</h2>
        </div>
        <div class="exhibits-strip-grid">
          <div
            v-for="ex in EXHIBITS.slice(0, 4)"
            :key="ex.id"
            class="mini-exhibit-card"
            @click="emit('open-exhibit', ex)"
          >
            <img :src="ex.imageUrl" :alt="ex.title" :class="['mini-ex-img', `filter-${props.filterMode}`]" />
            <div class="mini-ex-meta">
              <span class="mini-ex-inv">{{ ex.invNumber }}</span>
              <h4 class="mini-ex-title">{{ ex.title }}</h4>
            </div>
          </div>
        </div>
      </section>

      <!-- REALISTIC WEBSITE FOOTER -->
      <footer class="site-footer">
        <div class="footer-col">
          <div class="footer-brand">
            <OrthodoxCross :size="20" color="#b8860b" />
            <strong>Музей Запорожской епархии УПЦ</strong>
          </div>
          <p>Церковно-исторический и культурно-просветительский центр при Свято-Покровском архиерейском соборе.</p>
        </div>
        <div class="footer-col">
          <h4>Разделы сайта</h4>
          <a @click="scrollToSection('c1-chronicle')">Летопись епархии</a>
          <a @click="scrollToSection('shrines')">Святыни и реликвии</a>
          <a @click="scrollToSection('saints')">Жития местночтимых святых</a>
          <a @click="scrollToSection('temples')">Экскурсия по храмам</a>
        </div>
        <div class="footer-col">
          <h4>Контакты и расписание</h4>
          <p>г. Запорожье, пр. Соборный, 37</p>
          <p>Вт–Вс: 09:00 – 17:00</p>
          <p>Официальный портал епархии: hramzp.ua</p>
        </div>
      </footer>
    </div>
  </div>
</template>

<style scoped>
.concept-one-wrapper {
  background: #ebe3d3;
  padding: 0 1rem 3rem 1rem;
  width: 100%;
  overflow-x: hidden;
  font-family: 'EB Garamond', Georgia, serif;
  color: #2c221e;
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
  background: #8c6b32;
  color: #fff;
  padding: 0.22rem 0.65rem;
  border-radius: 3px;
  font-weight: 700;
}

.concept-name {
  font-weight: 700;
  color: #2c221e;
}

.concept-desc {
  color: #635347;
}

.board-frame {
  max-width: 1220px;
  width: 100%;
  margin: 0 auto;
  background: #f7f2e7;
  border: 1px solid #cbb999;
  box-shadow: 0 20px 50px rgba(34, 24, 16, 0.14);
  padding: 0 2.25rem 2.5rem 2.25rem;
  display: flex;
  flex-direction: column;
  gap: 3rem;
}

/* Header */
.site-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.5rem;
  padding: 1.4rem 0;
  border-bottom: 2px solid #d4c4a8;
  flex-wrap: wrap;
}

.site-brand {
  display: flex;
  align-items: center;
  gap: 0.8rem;
}

.site-brand-text {
  display: flex;
  flex-direction: column;
}

.site-brand-title {
  font-family: 'Playfair Display', serif;
  font-size: 1.1rem;
  font-weight: 700;
  color: #2c221e;
}

.site-brand-sub {
  font-family: 'Inter', sans-serif;
  font-size: 0.72rem;
  color: #7d6852;
  letter-spacing: 0.04em;
}

.site-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.nav-link {
  background: transparent;
  border: none;
  font-family: 'Inter', sans-serif;
  font-size: 0.84rem;
  font-weight: 500;
  color: #4e3f37;
  padding: 0.45rem 0.75rem;
  cursor: pointer;
  border-bottom: 2px solid transparent;
  transition: all 0.2s;
}

.nav-link:hover,
.nav-link.active {
  color: #8c6b32;
  border-bottom-color: #b8860b;
}

/* Hero */
.hero-section {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 2.5rem;
  align-items: center;
}

.hero-eyebrow {
  font-family: 'Inter', sans-serif;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #9e7315;
  display: block;
  margin-bottom: 0.65rem;
}

.hero-title {
  font-family: 'Playfair Display', serif;
  font-size: 2.55rem;
  line-height: 1.15;
  margin: 0 0 1rem 0;
  color: #241b16;
}

.hero-lead {
  font-size: 1.08rem;
  line-height: 1.65;
  color: #4a3d35;
  margin: 0 0 1.5rem 0;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-bottom: 1.8rem;
}

.btn-primary {
  background: #8c6b32;
  color: #fff;
  border: none;
  padding: 0.75rem 1.35rem;
  font-family: 'Inter', sans-serif;
  font-size: 0.88rem;
  font-weight: 600;
  border-radius: 4px;
  cursor: pointer;
}

.btn-secondary {
  background: #fdfbf6;
  color: #8c6b32;
  border: 1px solid #8c6b32;
  padding: 0.75rem 1.25rem;
  font-family: 'Inter', sans-serif;
  font-size: 0.88rem;
  font-weight: 600;
  border-radius: 4px;
  cursor: pointer;
}

.hero-stats-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  padding-top: 1.2rem;
  border-top: 1px solid #d4c4a8;
}

.stat-box {
  display: flex;
  flex-direction: column;
}

.stat-num {
  font-family: 'Playfair Display', serif;
  font-size: 1.3rem;
  font-weight: 700;
  color: #8c6b32;
}

.stat-label {
  font-family: 'Inter', sans-serif;
  font-size: 0.74rem;
  color: #6b5a4e;
}

.passe-partout-card {
  background: #fdfbf6;
  padding: 1rem;
  border: 1px solid #cbb999;
  box-shadow: 0 14px 35px rgba(44, 34, 30, 0.14);
  cursor: pointer;
  transition: transform 0.25s;
}

.passe-partout-card:hover {
  transform: translateY(-4px);
}

.embossed-border {
  border: 1px solid #dfd2b9;
  padding: 0.65rem;
}

.hero-photo {
  width: 100%;
  height: 360px;
  object-fit: cover;
  display: block;
}

.passe-caption {
  padding-top: 0.8rem;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.passe-caption strong {
  font-family: 'Playfair Display', serif;
  font-size: 1rem;
}

.passe-caption span {
  font-family: 'Inter', sans-serif;
  font-size: 0.75rem;
  color: #7d6852;
}

/* Divider */
.gold-filigree-divider {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.gold-filigree-divider .line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, #c5a059, transparent);
}

.gold-filigree-divider .gem {
  color: #b8860b;
  font-size: 1.1rem;
}

/* Chronicle & Hierarchs */
.chronicle-grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 2.5rem;
  align-items: start;
}

.col-eyebrow {
  font-family: 'Inter', sans-serif;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: #9e7315;
  display: block;
  margin-bottom: 0.35rem;
}

.col-heading {
  font-family: 'Playfair Display', serif;
  font-size: 1.55rem;
  margin: 0 0 1.25rem 0;
}

.timeline-list {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.timeline-item {
  display: grid;
  grid-template-columns: 115px 1fr;
  gap: 1rem;
  padding: 1rem;
  background: #fdfbf6;
  border: 1px solid #dfd2b9;
  cursor: pointer;
  transition: all 0.2s;
}

.timeline-item.active {
  border-color: #b8860b;
  box-shadow: 0 4px 14px rgba(184, 134, 11, 0.14);
}

.t-year-badge {
  font-family: 'Playfair Display', serif;
  font-weight: 700;
  color: #8c6b32;
  font-size: 0.95rem;
}

.t-title {
  margin: 0 0 0.3rem 0;
  font-size: 1.02rem;
}

.t-desc {
  margin: 0 0 0.35rem 0;
  font-size: 0.9rem;
  line-height: 1.5;
  color: #4a3d35;
}

.t-sig {
  font-family: 'Inter', sans-serif;
  font-size: 0.74rem;
  color: #9e7315;
  font-weight: 600;
}

.hierarchs-stack {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.hierarch-card {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  background: #fdfbf6;
  border: 1px solid #dfd2b9;
}

.hierarch-photo {
  width: 82px;
  height: 100px;
  object-fit: cover;
  border-radius: 3px;
  flex-shrink: 0;
}

.h-years {
  font-family: 'Inter', sans-serif;
  font-size: 0.72rem;
  color: #9e7315;
  font-weight: 700;
}

.h-name {
  margin: 0.15rem 0;
  font-size: 1.05rem;
}

.h-title {
  margin: 0 0 0.35rem 0;
  font-size: 0.84rem;
  font-style: italic;
  color: #6b5a4e;
}

.h-bio {
  margin: 0;
  font-size: 0.86rem;
  line-height: 1.45;
}

.featured-archival-card {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  background: #efe6d5;
  border: 1px solid #cbb999;
  cursor: pointer;
}

.featured-photo {
  width: 110px;
  height: 85px;
  object-fit: cover;
  flex-shrink: 0;
}

.f-inv {
  font-family: 'Courier Prime', monospace;
  font-size: 0.72rem;
  color: #8c6b32;
}

.featured-text h4 {
  margin: 0.2rem 0;
  font-size: 0.96rem;
}

.featured-text p {
  margin: 0;
  font-size: 0.82rem;
  opacity: 0.85;
}

/* Exhibits Strip */
.exhibits-strip-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.2rem;
}

.mini-exhibit-card {
  background: #fdfbf6;
  border: 1px solid #d4c4a8;
  cursor: pointer;
  overflow: hidden;
  transition: transform 0.2s;
}

.mini-exhibit-card:hover {
  transform: translateY(-3px);
}

.mini-ex-img {
  width: 100%;
  height: 150px;
  object-fit: cover;
  display: block;
}

.mini-ex-meta {
  padding: 0.8rem;
}

.mini-ex-inv {
  font-family: 'Courier Prime', monospace;
  font-size: 0.7rem;
  color: #9e7315;
}

.mini-ex-title {
  margin: 0.25rem 0 0 0;
  font-size: 0.92rem;
  line-height: 1.3;
}

/* Footer */
.site-footer {
  display: grid;
  grid-template-columns: 1.2fr 1fr 1fr;
  gap: 2rem;
  padding-top: 2rem;
  border-top: 2px solid #d4c4a8;
  font-size: 0.88rem;
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.6rem;
}

.footer-col h4 {
  margin: 0 0 0.6rem 0;
  font-family: 'Playfair Display', serif;
}

.footer-col a {
  display: block;
  margin-bottom: 0.35rem;
  color: #6b5a4e;
  cursor: pointer;
}

.footer-col a:hover {
  color: #8c6b32;
}

.footer-col p {
  margin: 0 0 0.35rem 0;
  color: #5a4c43;
}

/* Filters */
.filter-sepia { filter: sepia(0.75) contrast(1.06) brightness(0.95); }
.filter-bw { filter: grayscale(1) contrast(1.18) brightness(0.96); }
.filter-vintage { filter: sepia(0.35) saturate(0.85) contrast(1.05); }
.filter-natural { filter: none; }

@media (max-width: 960px) {
  .board-frame { padding: 0 1.25rem 2rem 1.25rem; }
  .hero-section, .chronicle-grid, .site-footer { grid-template-columns: 1fr; }
  .exhibits-strip-grid { grid-template-columns: repeat(2, 1fr); }
  .timeline-item { grid-template-columns: 1fr; }
}
</style>
