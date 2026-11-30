<script setup lang="ts">
import type { ConceptType } from '@/types/museum'

const emit = defineEmits<{
  (e: 'select-concept', concept: ConceptType): void
}>()
</script>

<template>
  <div class="gallery-wall-wrapper">
    <div class="gallery-intro">
      <span class="gallery-tag">МУЗЕЙНАЯ ЭКСПОЗИЦИЯ • 3 РЕАЛИСТИЧНЫХ МАКЕТА САЙТА</span>
      <h2 class="gallery-heading">Сравнительный выставочный стенд концептов</h2>
      <p class="gallery-subheading">
        Каждый макет — полноценный сайт музея Запорожской епархии УПЦ с летописью, святынями, житиями местночтимых святых и встроенной экскурсией по храмам. Нажмите на любой стенд для полноэкранного просмотра.
      </p>
    </div>

    <div class="exhibition-wall-stage">
      <div class="stands-row">
        <!-- Stand 1: Летопись и Камень -->
        <div class="stand-pod" @click="emit('select-concept', 'concept-1')">
          <div class="poster-frame frame-c1">
            <div class="poster-mini-content c1-mini">
              <div class="mini-header">
                <span class="mini-cross">☦</span>
                <span class="mini-nav">Летопись • Святыни • Жития • Экскурсия</span>
              </div>
              <h3 class="mini-title">МУЗЕЙ ЗАПОРОЖСКОЙ ЕПАРХИИ УПЦ</h3>

              <div class="mini-hero-split">
                <div class="mini-photo-frame">
                  <img src="/images/eparchy/pokrovsky-sobor.jpg" alt="Свято-Покровский собор" />
                  <span>Покровский собор</span>
                </div>
                <div class="mini-timeline">
                  <div class="mini-t-node"><strong>1775</strong> Сечевые храмы</div>
                  <div class="mini-t-node"><strong>1894</strong> Покровский собор</div>
                  <div class="mini-t-node"><strong>1992</strong> Возрождение епархии</div>
                </div>
              </div>

              <div class="mini-sections-strip">
                <div class="mini-sec-card">
                  <img src="/images/eparchy/novomucheniki-1.jpg" alt="Жития святых" />
                  <span>Жития святых</span>
                </div>
                <div class="mini-sec-card">
                  <img src="/images/eparchy/svyatynya-1.jpg" alt="Святыни" />
                  <span>Святыни</span>
                </div>
                <div class="mini-sec-card">
                  <img src="/images/eparchy/nikolaevsky-monastery.jpg" alt="Экскурсия по храмам" />
                  <span>Экскурсия</span>
                </div>
              </div>
            </div>
            <div class="stand-overlay">
              <span class="open-btn">Открыть макет 1 в полный размер →</span>
            </div>
          </div>
          <div class="stand-pedestal-label">
            <span class="p-num">Концепт 1</span>
            <span class="p-name">«Летопись и Камень»</span>
            <span class="p-char">Классическое паспарту • Хронология • Золотая охра</span>
          </div>
        </div>

        <!-- Stand 2: Тишина и Свет -->
        <div class="stand-pod" @click="emit('select-concept', 'concept-2')">
          <div class="poster-frame frame-c2">
            <div class="poster-mini-content c2-mini">
              <div class="mini-header">
                <span class="mini-cross">☦</span>
                <span class="mini-nav">Главная • Экскурсия • Святыни • Жития</span>
              </div>
              <h3 class="mini-title">Свет веры и память Запорожского края</h3>

              <div class="mini-c2-collage">
                <div class="mini-arch">
                  <img src="/images/eparchy/andreevsky-sobor.jpg" alt="Андреевский собор" />
                  <span>Андреевский собор</span>
                </div>
                <div class="mini-pebbles-col">
                  <div class="mini-pebble-photo">
                    <img src="/images/eparchy/nikolaevsky-monastery.jpg" alt="Николаевский монастырь" />
                  </div>
                  <div class="mini-pebble-photo">
                    <img src="/images/eparchy/svyatynya-1.jpg" alt="Ковчег со святынями" />
                  </div>
                </div>
              </div>

              <div class="mini-c2-pills">
                <span>🗺️ 6 храмов маршрута</span>
                <span>🕊️ Собор святых</span>
                <span>🕯️ Святыни</span>
              </div>
            </div>
            <div class="stand-overlay">
              <span class="open-btn">Открыть макет 2 в полный размер →</span>
            </div>
          </div>
          <div class="stand-pedestal-label">
            <span class="p-num">Концепт 2</span>
            <span class="p-name">«Тишина и Свет»</span>
            <span class="p-char">Арочные формы • Светоносный минимализм • Журнальный стиль</span>
          </div>
        </div>

        <!-- Stand 3: Архивная Папка -->
        <div class="stand-pod" @click="emit('select-concept', 'concept-3')">
          <div class="poster-frame frame-c3">
            <div class="poster-mini-content c3-mini">
              <div class="mini-header-stamp">
                <span class="stamp-chip">ДЕЛО № 14-УПЦ</span>
                <span class="stamp-sub">ОПИСЬ ФОНДА</span>
              </div>
              <h3 class="mini-title-c3">МУЗЕЙ ЗАПОРОЖСКОЙ ЕПАРХИИ</h3>

              <div class="mini-c3-pinned">
                <div class="mini-pin-card tilt-l">
                  <img src="/images/eparchy/pokrovsky-sobor.jpg" alt="Покровский собор" />
                  <span>МЗЕ-АРХ-001</span>
                </div>
                <div class="mini-pin-card tilt-r">
                  <img src="/images/eparchy/kalnyshevsky-1.jpg" alt="Праведный Петр Калнышевский" />
                  <span>МЗЕ-ДК-077</span>
                </div>
              </div>

              <div class="mini-typewriter-box">
                <span>• Храмы: 6 остановок маршрута</span>
                <span>• Святыни и дела новомучеников</span>
              </div>
            </div>
            <div class="stand-overlay">
              <span class="open-btn">Открыть макет 3 в полный размер →</span>
            </div>
          </div>
          <div class="stand-pedestal-label">
            <span class="p-num">Концепт 3</span>
            <span class="p-name">«Архивная Папка»</span>
            <span class="p-char">Тактильный крафт • Машинописная опись • Дела святых</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.gallery-wall-wrapper {
  background: linear-gradient(180deg, #1d1916 0%, #2a241f 100%);
  min-height: calc(100vh - 70px);
  width: 100%;
  padding: 2rem 1.5rem 3.5rem 1.5rem;
  color: #f4ebd9;
}

.gallery-intro {
  max-width: 900px;
  margin: 0 auto 2.5rem auto;
  text-align: center;
}

.gallery-tag {
  display: inline-block;
  font-size: 0.72rem;
  letter-spacing: 0.16em;
  color: #d4af37;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.gallery-heading {
  font-family: 'Playfair Display', serif;
  font-size: 2.1rem;
  margin: 0 0 0.6rem 0;
  color: #fff;
}

.gallery-subheading {
  font-size: 0.95rem;
  color: #cfc5b4;
  line-height: 1.55;
  margin: 0;
}

.exhibition-wall-stage {
  max-width: 1300px;
  margin: 0 auto;
}

.stands-row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;
  align-items: stretch;
}

.stand-pod {
  display: flex;
  flex-direction: column;
  cursor: pointer;
  min-width: 0;
}

.poster-frame {
  position: relative;
  border-radius: 8px;
  overflow: hidden;
  padding: 1rem;
  min-height: 410px;
  display: flex;
  flex-direction: column;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.45);
}

.stand-pod:hover .poster-frame {
  transform: translateY(-6px);
  box-shadow: 0 24px 50px rgba(212, 175, 55, 0.22);
}

.frame-c1 {
  background: #f7f2e7;
  color: #2c221e;
  border: 3px solid #b8860b;
}

.frame-c2 {
  background: #faf9f6;
  color: #1f2724;
  border: 3px solid #cfd6d2;
}

.frame-c3 {
  background: #ede4d3;
  color: #2b211a;
  border: 3px solid #8b3a2b;
}

.poster-mini-content {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  flex: 1;
}

.mini-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.64rem;
  border-bottom: 1px solid rgba(0, 0, 0, 0.12);
  padding-bottom: 0.4rem;
}

.mini-cross {
  font-size: 0.9rem;
  color: #8c6b32;
}

.mini-title {
  font-family: 'Playfair Display', serif;
  font-size: 1rem;
  margin: 0;
  line-height: 1.25;
}

.mini-hero-split {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 0.6rem;
}

.mini-photo-frame {
  background: #fff;
  padding: 0.3rem;
  border: 1px solid #d4c4a8;
}

.mini-photo-frame img {
  width: 100%;
  height: 115px;
  object-fit: cover;
  display: block;
}

.mini-photo-frame span {
  display: block;
  font-size: 0.62rem;
  margin-top: 0.25rem;
  font-weight: 600;
}

.mini-timeline {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.mini-t-node {
  background: #fdfbf6;
  border: 1px solid #dfd2b9;
  padding: 0.35rem 0.45rem;
  font-size: 0.64rem;
}

.mini-t-node strong {
  color: #8c6b32;
}

.mini-sections-strip {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.45rem;
  margin-top: auto;
}

.mini-sec-card {
  background: #fdfbf6;
  border: 1px solid #dfd2b9;
  padding: 0.25rem;
  text-align: center;
}

.mini-sec-card img {
  width: 100%;
  height: 62px;
  object-fit: cover;
  display: block;
}

.mini-sec-card span {
  font-size: 0.62rem;
  font-weight: 600;
  display: block;
  margin-top: 0.2rem;
}

/* Concept 2 Mini */
.mini-c2-collage {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 0.6rem;
  flex: 1;
}

.mini-arch {
  position: relative;
  border-radius: 60px 60px 10px 10px;
  overflow: hidden;
}

.mini-arch img {
  width: 100%;
  height: 185px;
  object-fit: cover;
  display: block;
}

.mini-arch span {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 0.35rem 0.5rem;
  background: rgba(20, 30, 24, 0.78);
  color: #fff;
  font-size: 0.64rem;
}

.mini-pebbles-col {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.mini-pebble-photo {
  border-radius: 12px;
  overflow: hidden;
  flex: 1;
}

.mini-pebble-photo img {
  width: 100%;
  height: 88px;
  object-fit: cover;
  display: block;
}

.mini-c2-pills {
  display: flex;
  justify-content: space-between;
  gap: 0.3rem;
  font-size: 0.62rem;
  margin-top: auto;
}

.mini-c2-pills span {
  background: #eef2ef;
  color: #2f4538;
  padding: 0.3rem 0.45rem;
  border-radius: 50px;
  font-weight: 600;
}

/* Concept 3 Mini */
.mini-header-stamp {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: 'Courier Prime', monospace;
  font-size: 0.65rem;
}

.stamp-chip {
  border: 1.5px solid #8b3a2b;
  color: #8b3a2b;
  padding: 0.1rem 0.35rem;
  font-weight: 700;
}

.mini-title-c3 {
  font-family: 'PT Serif', serif;
  font-size: 1rem;
  margin: 0;
}

.mini-c3-pinned {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.65rem;
  margin: 0.4rem 0;
}

.mini-pin-card {
  background: #fffdf8;
  padding: 0.35rem;
  border: 1px solid #cbb89d;
  box-shadow: 2px 4px 8px rgba(0, 0, 0, 0.12);
}

.tilt-l { transform: rotate(-2deg); }
.tilt-r { transform: rotate(2deg); }

.mini-pin-card img {
  width: 100%;
  height: 125px;
  object-fit: cover;
  display: block;
}

.mini-pin-card span {
  display: block;
  font-family: 'Courier Prime', monospace;
  font-size: 0.62rem;
  color: #8b3a2b;
  margin-top: 0.25rem;
}

.mini-typewriter-box {
  background: #f9f5eb;
  border: 1px dashed #8a7b66;
  padding: 0.55rem;
  font-family: 'Courier Prime', monospace;
  font-size: 0.68rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  margin-top: auto;
}

/* Hover Overlay */
.stand-overlay {
  position: absolute;
  inset: 0;
  background: rgba(20, 16, 12, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.25s ease;
}

.stand-pod:hover .stand-overlay {
  opacity: 1;
}

.open-btn {
  background: #d4af37;
  color: #1c1610;
  font-weight: 700;
  font-size: 0.84rem;
  padding: 0.65rem 1.15rem;
  border-radius: 4px;
}

.stand-pedestal-label {
  padding-top: 1rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.p-num {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: #d4af37;
  font-weight: 700;
}

.p-name {
  font-family: 'Playfair Display', serif;
  font-size: 1.2rem;
  color: #fff;
}

.p-char {
  font-size: 0.8rem;
  color: #b7aa96;
}

@media (max-width: 1024px) {
  .stands-row {
    grid-template-columns: 1fr;
    max-width: 480px;
    margin: 0 auto;
  }
}
</style>
