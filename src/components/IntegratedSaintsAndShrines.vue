<script setup lang="ts">
import { ref, computed } from 'vue'
import { LOCAL_SAINTS, SACRED_SHRINES, MUSEUM_EVENTS } from '@/data/museumData'
import type { ConceptVariant, PhotoFilterMode, LocalSaintItem } from '@/types/museum'

const props = defineProps<{
  variant: ConceptVariant
  filterMode: PhotoFilterMode
}>()

const activeSaintId = ref<string>(LOCAL_SAINTS[0]!.id)
const activeShrineFilter = ref<'all' | 'relics' | 'icon' | 'artifact'>('all')
const bookingSubmitted = ref(false)
const bookingName = ref('')
const bookingDate = ref('')

const activeSaint = computed<LocalSaintItem>(() => {
  return LOCAL_SAINTS.find(s => s.id === activeSaintId.value) ?? LOCAL_SAINTS[0]!
})

const filteredShrines = computed(() => {
  if (activeShrineFilter.value === 'all') return SACRED_SHRINES
  return SACRED_SHRINES.filter(s => s.type === activeShrineFilter.value)
})

function submitBooking() {
  if (!bookingName.value.trim()) return
  bookingSubmitted.value = true
  setTimeout(() => {
    bookingName.value = ''
    bookingDate.value = ''
  }, 400)
}
</script>

<template>
  <div :class="['integrated-eparchy-sections', `variant-${props.variant}`]">
    <!-- SECTION A: SACRED SHRINES & RELICS -->
    <section id="shrines" class="eparchy-section shrines-section">
      <div class="section-head">
        <div class="head-left">
          <span class="section-eyebrow">
            {{ props.variant === 'archive' ? 'ОПИСЬ ФОНДА • СВЯТЫНИ' : 'СВЯТЫНИ ЗАПОРОЖСКОЙ ЕПАРХИИ УПЦ' }}
          </span>
          <h2 class="section-heading">Чтимые иконы, мощи и церковные реликвии</h2>
          <p class="section-lead">
            Духовные сокровища соборов, приходов и монастырей Запорожского края, сохраненные сквозь эпоху испытаний.
          </p>
        </div>

        <div class="shrine-filter-pills">
          <button
            v-for="tab in [
              { id: 'all', label: 'Все святыни' },
              { id: 'relics', label: 'Святые мощи' },
              { id: 'icon', label: 'Чтимые иконы' },
              { id: 'artifact', label: 'Обители' }
            ]"
            :key="tab.id"
            :class="['filter-pill-btn', { active: activeShrineFilter === tab.id }]"
            @click="activeShrineFilter = tab.id as any"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>

      <div class="shrines-grid">
        <article
          v-for="shrine in filteredShrines"
          :key="shrine.id"
          class="shrine-card"
        >
          <div class="shrine-photo-wrap">
            <img
              :src="shrine.imageUrl"
              :alt="shrine.title"
              :class="['shrine-photo', `filter-${props.filterMode}`]"
            />
            <span class="shrine-type-badge">
              {{ shrine.type === 'relics' ? 'Мощевик' : shrine.type === 'icon' ? 'Икона' : 'Реликвия' }}
            </span>
          </div>
          <div class="shrine-body">
            <span class="shrine-origin">{{ shrine.feastOrOrigin }}</span>
            <h3 class="shrine-title">{{ shrine.title }}</h3>
            <p class="shrine-desc">{{ shrine.description }}</p>
            <div class="shrine-location">
              <span class="loc-pin">📍</span>
              <span>{{ shrine.location }}</span>
            </div>
          </div>
        </article>
      </div>
    </section>

    <!-- SECTION B: LIVES OF LOCALLY VENERATED SAINTS -->
    <section id="saints" class="eparchy-section saints-section">
      <div class="section-head">
        <div class="head-left">
          <span class="section-eyebrow">
            {{ props.variant === 'archive' ? 'АРХИВ КАНОНИЗАЦИИ • ЖИТИЯ' : 'СОБОР ЗАПОРОЖСКИХ СВЯТЫХ (13 / 26 ИЮНЯ)' }}
          </span>
          <h2 class="section-heading">Жития местночтимых святых и исповедников веры</h2>
          <p class="section-lead">
            Подвижники благочестия, новомученики и праведники, просиявшие на Запорожской земле и прославленные Украинской Православной Церковью.
          </p>
        </div>
      </div>

      <div class="saints-reader-layout">
        <!-- Left: Selector list -->
        <aside class="saints-list">
          <button
            v-for="saint in LOCAL_SAINTS"
            :key="saint.id"
            :class="['saint-selector-btn', { active: saint.id === activeSaint.id }]"
            @click="activeSaintId = saint.id"
          >
            <img
              :src="saint.imageUrl"
              :alt="saint.name"
              :class="['saint-thumb', `filter-${props.filterMode}`]"
            />
            <div class="saint-btn-meta">
              <span class="saint-btn-dates">{{ saint.lifeDates }}</span>
              <span class="saint-btn-name">{{ saint.name }}</span>
              <span class="saint-btn-rank">{{ saint.rank }}</span>
            </div>
          </button>
        </aside>

        <!-- Right: Full Vita Reading Pane -->
        <div class="saint-vita-pane">
          <div class="vita-top">
            <div class="vita-photo-box">
              <img
                :src="activeSaint.imageUrl"
                :alt="activeSaint.name"
                :class="['vita-photo', `filter-${props.filterMode}`]"
              />
            </div>
            <div class="vita-header-info">
              <span class="vita-feast">День памяти: {{ activeSaint.feastDay }}</span>
              <h3 class="vita-name">{{ activeSaint.name }}</h3>
              <p class="vita-rank">{{ activeSaint.rank }} ({{ activeSaint.lifeDates }})</p>
              <p class="vita-summary">{{ activeSaint.shortSummary }}</p>
            </div>
          </div>

          <div class="vita-divider"></div>

          <div class="vita-full-text">
            <h4 class="vita-subhead">Жизнеописание и духовный подвиг</h4>
            <p class="vita-paragraph">{{ activeSaint.fullVita }}</p>
            <div class="vita-veneration">
              <strong>Место особого почитания:</strong> {{ activeSaint.venerationPlace }}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION C: MUSEUM EVENTS & PILGRIMAGE VISIT -->
    <section id="visit" class="eparchy-section visit-section">
      <div class="visit-grid">
        <!-- Left: Exhibitions & Lectures -->
        <div class="events-column">
          <span class="section-eyebrow">ПРОСВЕТИТЕЛЬСКАЯ ДЕЯТЕЛЬНОСТЬ</span>
          <h2 class="section-heading">Выставки, лектории и паломничество</h2>

          <div class="events-stack">
            <div v-for="ev in MUSEUM_EVENTS" :key="ev.id" class="event-row-card">
              <div class="event-meta-row">
                <span class="event-tag">{{ ev.tag }}</span>
                <span class="event-date">{{ ev.date }}</span>
              </div>
              <h3 class="event-title">{{ ev.title }}</h3>
              <p class="event-summary">{{ ev.summary }}</p>
            </div>
          </div>
        </div>

        <!-- Right: Practical Museum Visit Card & Booking -->
        <div class="visit-info-card">
          <span class="visit-badge">ПОСЕЩЕНИЕ МУЗЕЯ</span>
          <h3 class="visit-title">Музей истории Запорожской епархии УПЦ</h3>

          <ul class="visit-details-list">
            <li><strong>Адрес:</strong> г. Запорожье, проспект Соборный, 37 (при Свято-Покровском архиерейском соборе)</li>
            <li><strong>Часы работы:</strong> Вт–Вс с 09:00 до 17:00 (понедельник — выходной)</li>
            <li><strong>Вход:</strong> Свободный, по благословению епархиального управления</li>
            <li><strong>Экскурсии:</strong> Индивидуальные, школьные и паломнические группы</li>
          </ul>

          <div class="booking-box">
            <h4 class="booking-heading">Запись на экскурсию по музею и храмам</h4>
            <div v-if="bookingSubmitted" class="booking-success">
              ✓ Заявка принята в макетном режиме. Дежурный экскурсовод свяжется с вами для уточнения времени.
            </div>
            <form v-else class="booking-form" @submit.prevent="submitBooking">
              <input
                v-model="bookingName"
                type="text"
                placeholder="Ваше имя или приход / школа"
                class="booking-input"
                required
              />
              <input
                v-model="bookingDate"
                type="text"
                placeholder="Желаемая дата (например, суббота 12:00)"
                class="booking-input"
              />
              <button type="submit" class="booking-submit-btn">
                Оставить заявку на экскурсию →
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.integrated-eparchy-sections {
  display: flex;
  flex-direction: column;
  gap: 3.5rem;
}

.eparchy-section {
  position: relative;
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1.5rem;
  flex-wrap: wrap;
  margin-bottom: 1.8rem;
}

.section-eyebrow {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  margin-bottom: 0.4rem;
}

.section-heading {
  margin: 0 0 0.45rem 0;
  font-size: 1.65rem;
  line-height: 1.25;
}

.section-lead {
  margin: 0;
  font-size: 0.95rem;
  max-width: 660px;
  line-height: 1.55;
  opacity: 0.85;
}

/* Filter Pills */
.shrine-filter-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.filter-pill-btn {
  padding: 0.4rem 0.85rem;
  font-size: 0.8rem;
  cursor: pointer;
  border-radius: 4px;
  transition: all 0.2s ease;
}

/* Shrines Grid */
.shrines-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.35rem;
}

.shrine-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.shrine-card:hover {
  transform: translateY(-4px);
}

.shrine-photo-wrap {
  position: relative;
  height: 210px;
  overflow: hidden;
}

.shrine-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.shrine-type-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 0.25rem 0.65rem;
  border-radius: 3px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.shrine-body {
  padding: 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
}

.shrine-origin {
  font-size: 0.75rem;
  font-weight: 600;
}

.shrine-title {
  margin: 0;
  font-size: 1.08rem;
  line-height: 1.35;
}

.shrine-desc {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.55;
  opacity: 0.88;
  flex: 1;
}

.shrine-location {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.78rem;
  padding-top: 0.6rem;
  margin-top: 0.3rem;
  border-top: 1px solid rgba(0, 0, 0, 0.08);
}

/* Saints Reader */
.saints-reader-layout {
  display: grid;
  grid-template-columns: minmax(0, 300px) minmax(0, 1fr);
  gap: 1.5rem;
  align-items: start;
}

.saints-list {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.saint-selector-btn {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.75rem;
  text-align: left;
  cursor: pointer;
  transition: all 0.2s ease;
}

.saint-thumb {
  width: 54px;
  height: 54px;
  object-fit: cover;
  border-radius: 4px;
  flex-shrink: 0;
}

.saint-btn-meta {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.saint-btn-dates {
  font-size: 0.7rem;
  opacity: 0.75;
}

.saint-btn-name {
  font-size: 0.9rem;
  font-weight: 700;
  line-height: 1.25;
}

.saint-btn-rank {
  font-size: 0.74rem;
  opacity: 0.8;
}

.saint-vita-pane {
  padding: 1.8rem;
}

.vita-top {
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 1.5rem;
  align-items: start;
}

.vita-photo-box {
  overflow: hidden;
  border-radius: 4px;
}

.vita-photo {
  width: 100%;
  height: 220px;
  object-fit: cover;
  display: block;
}

.vita-feast {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.25rem 0.65rem;
  border-radius: 3px;
  margin-bottom: 0.6rem;
}

.vita-name {
  margin: 0 0 0.3rem 0;
  font-size: 1.45rem;
}

.vita-rank {
  margin: 0 0 0.75rem 0;
  font-size: 0.9rem;
  font-style: italic;
  opacity: 0.85;
}

.vita-summary {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.55;
}

.vita-divider {
  height: 1px;
  margin: 1.4rem 0;
  background: rgba(0, 0, 0, 0.1);
}

.vita-subhead {
  margin: 0 0 0.5rem 0;
  font-size: 1rem;
}

.vita-paragraph {
  margin: 0 0 1rem 0;
  font-size: 0.95rem;
  line-height: 1.7;
}

.vita-veneration {
  font-size: 0.86rem;
  padding: 0.75rem 1rem;
  border-radius: 4px;
  background: rgba(0, 0, 0, 0.04);
}

/* Visit & Events */
.visit-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 2rem;
  align-items: start;
}

.events-stack {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1.2rem;
}

.event-row-card {
  padding: 1.1rem 1.25rem;
}

.event-meta-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.4rem;
}

.event-tag {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  padding: 0.15rem 0.55rem;
  border-radius: 3px;
}

.event-date {
  font-size: 0.78rem;
  opacity: 0.75;
}

.event-title {
  margin: 0 0 0.35rem 0;
  font-size: 1.02rem;
}

.event-summary {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.5;
  opacity: 0.85;
}

.visit-info-card {
  padding: 1.6rem;
}

.visit-badge {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  margin-bottom: 0.5rem;
}

.visit-title {
  margin: 0 0 1rem 0;
  font-size: 1.2rem;
}

.visit-details-list {
  margin: 0 0 1.3rem 0;
  padding-left: 1.1rem;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  font-size: 0.86rem;
  line-height: 1.5;
}

.booking-box {
  padding-top: 1rem;
  border-top: 1px solid rgba(0, 0, 0, 0.1);
}

.booking-heading {
  margin: 0 0 0.75rem 0;
  font-size: 0.92rem;
}

.booking-form {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.booking-input {
  padding: 0.55rem 0.75rem;
  font-size: 0.86rem;
  border-radius: 4px;
  border: 1px solid rgba(0, 0, 0, 0.2);
  background: rgba(255, 255, 255, 0.85);
}

.booking-submit-btn {
  padding: 0.65rem 1rem;
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  border: none;
  border-radius: 4px;
  transition: opacity 0.2s;
}

.booking-submit-btn:hover {
  opacity: 0.9;
}

.booking-success {
  padding: 0.75rem;
  border-radius: 4px;
  background: rgba(46, 125, 50, 0.12);
  color: #1b5e20;
  font-size: 0.85rem;
  line-height: 1.45;
}

/* =========================================
   VARIANT 1: CHRONICLE (Летопись и Камень)
   ========================================= */
.variant-chronicle {
  font-family: 'EB Garamond', Georgia, serif;
  color: #2c221e;
}

.variant-chronicle .section-eyebrow {
  color: #9e7315;
  font-family: 'Inter', sans-serif;
}

.variant-chronicle .section-heading {
  font-family: 'Playfair Display', serif;
  color: #2c221e;
}

.variant-chronicle .filter-pill-btn {
  background: #fdfbf6;
  border: 1px solid #d4c4a8;
  color: #4e3f37;
  font-family: 'Inter', sans-serif;
}

.variant-chronicle .filter-pill-btn.active {
  background: #8c6b32;
  color: #fff;
  border-color: #8c6b32;
}

.variant-chronicle .shrine-card,
.variant-chronicle .saint-vita-pane,
.variant-chronicle .event-row-card,
.variant-chronicle .visit-info-card {
  background: #fdfbf6;
  border: 1px solid #d4c4a8;
  box-shadow: 0 6px 18px rgba(44, 34, 30, 0.06);
}

.variant-chronicle .shrine-type-badge,
.variant-chronicle .vita-feast,
.variant-chronicle .event-tag {
  background: #b8860b;
  color: #fff;
  font-family: 'Inter', sans-serif;
}

.variant-chronicle .shrine-origin {
  color: #9e7315;
  font-family: 'Inter', sans-serif;
}

.variant-chronicle .saint-selector-btn {
  background: #f5efe2;
  border: 1px solid #d4c4a8;
  color: #2c221e;
}

.variant-chronicle .saint-selector-btn.active {
  background: #fdfbf6;
  border-color: #b8860b;
  box-shadow: 0 4px 12px rgba(184, 134, 11, 0.15);
}

.variant-chronicle .visit-badge {
  color: #9e7315;
  font-family: 'Inter', sans-serif;
}

.variant-chronicle .booking-submit-btn {
  background: #8c6b32;
  color: #fff;
}

/* =========================================
   VARIANT 2: SILENCE & LIGHT (Тишина и Свет)
   ========================================= */
.variant-silence {
  font-family: 'Inter', sans-serif;
  color: #2d3436;
}

.variant-silence .section-eyebrow {
  color: #7a8b82;
}

.variant-silence .section-heading {
  font-family: 'Playfair Display', serif;
  font-weight: 500;
  color: #1f2724;
}

.variant-silence .filter-pill-btn {
  background: #ffffff;
  border: 1px solid #e0ddd5;
  color: #555e5a;
  border-radius: 50px;
}

.variant-silence .filter-pill-btn.active {
  background: #2f4538;
  color: #ffffff;
  border-color: #2f4538;
}

.variant-silence .shrine-card,
.variant-silence .saint-vita-pane,
.variant-silence .event-row-card,
.variant-silence .visit-info-card {
  background: #ffffff;
  border: 1px solid #ebe8e0;
  border-radius: 14px;
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.04);
}

.variant-silence .shrine-type-badge,
.variant-silence .vita-feast,
.variant-silence .event-tag {
  background: #eef2ef;
  color: #2f4538;
  border-radius: 50px;
}

.variant-silence .shrine-origin {
  color: #7a8b82;
}

.variant-silence .saint-selector-btn {
  background: #ffffff;
  border: 1px solid #ebe8e0;
  border-radius: 12px;
  color: #2d3436;
}

.variant-silence .saint-selector-btn.active {
  border-color: #c5a059;
  background: #fcfaf5;
}

.variant-silence .visit-badge {
  color: #c5a059;
}

.variant-silence .booking-submit-btn {
  background: #2f4538;
  color: #fff;
  border-radius: 50px;
}

/* =========================================
   VARIANT 3: ARCHIVE (Архивная Папка)
   ========================================= */
.variant-archive {
  font-family: 'PT Serif', serif;
  color: #2b211a;
}

.variant-archive .section-eyebrow {
  font-family: 'Courier Prime', monospace;
  color: #8b3a2b;
}

.variant-archive .section-heading {
  font-family: 'PT Serif', serif;
  color: #221812;
}

.variant-archive .filter-pill-btn {
  font-family: 'Courier Prime', monospace;
  background: #f6f0e4;
  border: 1px dashed #8a7b66;
  color: #3e3229;
  border-radius: 0;
}

.variant-archive .filter-pill-btn.active {
  background: #2b211a;
  color: #f6f0e4;
  border-style: solid;
}

.variant-archive .shrine-card,
.variant-archive .saint-vita-pane,
.variant-archive .event-row-card,
.variant-archive .visit-info-card {
  background: #f9f5eb;
  border: 1px solid #bfa888;
  box-shadow: 3px 4px 0 rgba(58, 42, 28, 0.14);
}

.variant-archive .shrine-type-badge,
.variant-archive .vita-feast,
.variant-archive .event-tag {
  font-family: 'Courier Prime', monospace;
  background: #8b3a2b;
  color: #fff;
  border-radius: 0;
}

.variant-archive .shrine-origin {
  font-family: 'Courier Prime', monospace;
  color: #7c3a27;
}

.variant-archive .saint-selector-btn {
  background: #ede4d3;
  border: 1px solid #bfa888;
  color: #2b211a;
}

.variant-archive .saint-selector-btn.active {
  background: #f9f5eb;
  border-left: 4px solid #8b3a2b;
}

.variant-archive .visit-badge {
  font-family: 'Courier Prime', monospace;
  color: #8b3a2b;
}

.variant-archive .booking-submit-btn {
  font-family: 'Courier Prime', monospace;
  background: #2b211a;
  color: #f9f5eb;
  border-radius: 0;
}

/* Photo Filters */
.filter-sepia {
  filter: sepia(0.75) contrast(1.06) brightness(0.95);
}
.filter-bw {
  filter: grayscale(1) contrast(1.18) brightness(0.96);
}
.filter-vintage {
  filter: sepia(0.35) saturate(0.85) contrast(1.05);
}
.filter-natural {
  filter: none;
}

@media (max-width: 960px) {
  .shrines-grid {
    grid-template-columns: 1fr;
  }
  .saints-reader-layout {
    grid-template-columns: 1fr;
  }
  .vita-top {
    grid-template-columns: 1fr;
  }
  .visit-grid {
    grid-template-columns: 1fr;
  }
}
</style>

