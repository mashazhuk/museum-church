<script setup lang="ts">
defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()
</script>

<template>
  <div v-if="isOpen" class="drawer-overlay" @click.self="emit('close')">
    <div class="drawer-panel">
      <div class="drawer-header">
        <div>
          <span class="drawer-sub">МЕТОДОЛОГИЯ И ДИЗАЙН-КОНЦЕПЦИЯ</span>
          <h3 class="drawer-title">Как оформить музей Запорожской епархии</h3>
        </div>
        <button class="drawer-close" @click="emit('close')">✕</button>
      </div>

      <div class="drawer-content">
        <!-- Section 1: Low quality photo strategies -->
        <div class="guide-card">
          <div class="card-icon">🖼️</div>
          <div class="card-text">
            <h4>1. Решение проблемы малого количества и низкого разрешения фото</h4>
            <p>
              В церковных музеях старые фотографии часто имеют дефекты, малый размер или низкое разрешение. 
              <strong>Главное правило: никогда не растягивать старые фото на весь экран</strong> в виде баннеров или фонов.
            </p>
            <ul>
              <li><strong>Эффект «Паспарту» (Концепт 1):</strong> Снимок помещается в широкую благородную рамку с текстурой картона. Маленький размер фото выглядит намеренным и музейным.</li>
              <li><strong>Органические маски (Концепт 2):</strong> Мягкие скругления маскируют рваные углы и потертости сканов.</li>
              <li><strong>Архивный коллаж (Концепт 3):</strong> Карточки с фотоуголками и скрепками превращают даже газетную вырезку в исторический артефакт.</li>
            </ul>
          </div>
        </div>

        <!-- Section 2: Unified toning -->
        <div class="guide-card">
          <div class="card-icon">🎨</div>
          <div class="card-text">
            <h4>2. Единая тонировка (Сепия / Ч/Б)</h4>
            <p>
              Когда в одном разделе соседствуют дореволюционные снимки цвета сепии, советские черно-белые карточки и цветные фото 1990-х годов с плохой цветопередачей — возникает визуальный диссонанс. 
              <strong>Приведение всех снимков каталога к единому приглушенному тону</strong> (например, музейная сепия или глубокий графит) собирает сайт в гармоничное целое. Исходный цвет может мягко проявляться при клике.
            </p>
          </div>
        </div>

        <!-- Section 3: Timeline & typography as key visual anchor -->
        <div class="guide-card">
          <div class="card-icon">⏳</div>
          <div class="card-text">
            <h4>3. Хроника и смыслы взамен недостающих картинок</h4>
            <p>
              Если по какому-то важному событию (например, закрытие храмов в 1930-е или походные сечевые церкви 1775 г.) нет снимков:
            </p>
            <ul>
              <li>Используются цитаты очевидцев и выдержки из архивных документов.</li>
              <li>Крупные акцидентные даты и строгие антиквенные шрифты (EB Garamond, PT Serif).</li>
              <li>Фрагменты исторических карт и графические реконструкции фасадов.</li>
            </ul>
          </div>
        </div>

        <!-- Section 4: AI restoration recommendations -->
        <div class="guide-card">
          <div class="card-icon">🤖</div>
          <div class="card-text">
            <h4>4. Осторожное применение нейросетей (AI Upscale)</h4>
            <p>
              Для портретов священнослужителей и архиереев можно использовать AI-увеличение (Magnific AI, Topaz Photo AI, Real-ESRGAN), но со строгим ограничением креативности модели (Creativity / Hallucination = 0), чтобы сохранить подлинные черты лица и канонический вид облачений.
            </p>
          </div>
        </div>
      </div>

      <div class="drawer-footer">
        <button class="understood-btn" @click="emit('close')">Понятно, вернуться к концептам</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.drawer-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.75);
  backdrop-filter: blur(4px);
  z-index: 1100;
  display: flex;
  justify-content: flex-end;
  animation: fadeIn 0.25s ease;
}

.drawer-panel {
  max-width: 620px;
  width: 100%;
  height: 100vh;
  background: #FAF8F2;
  color: #2D2720;
  display: flex;
  flex-direction: column;
  box-shadow: -15px 0 45px rgba(0, 0, 0, 0.4);
  border-left: 1px solid #D8CCB8;
  animation: slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes slideIn {
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
}

.drawer-header {
  padding: 2rem 2.5rem 1.5rem;
  border-bottom: 1px solid #E2D7C4;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.drawer-sub {
  font-family: var(--font-typewriter);
  font-size: 0.72rem;
  font-weight: bold;
  letter-spacing: 0.12em;
  color: #B68D40;
}

.drawer-title {
  font-family: var(--font-serif-header);
  font-size: 1.5rem;
  font-weight: 600;
  color: #1F1914;
  margin-top: 0.3rem;
}

.drawer-close {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #EAE0CE;
  color: #4A3E31;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.drawer-close:hover {
  background: #A8282B;
  color: #FFF;
}

.drawer-content {
  flex: 1;
  overflow-y: auto;
  padding: 2rem 2.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.guide-card {
  display: flex;
  gap: 1.25rem;
  background: #FFFDF9;
  border: 1px solid #E2D7C4;
  border-radius: 6px;
  padding: 1.25rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
}

.card-icon {
  font-size: 1.8rem;
  flex-shrink: 0;
}

.card-text h4 {
  font-family: var(--font-serif-header);
  font-size: 1.05rem;
  font-weight: 600;
  color: #1F1914;
  margin-bottom: 0.4rem;
}

.card-text p {
  font-size: 0.86rem;
  line-height: 1.55;
  color: #554A3D;
  margin-bottom: 0.6rem;
}

.card-text ul {
  padding-left: 1.2rem;
  font-size: 0.82rem;
  line-height: 1.5;
  color: #4B4135;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.drawer-footer {
  padding: 1.5rem 2.5rem;
  border-top: 1px solid #E2D7C4;
  background: #FAF8F2;
}

.understood-btn {
  width: 100%;
  background: #B68D40;
  color: #FFF;
  font-weight: 600;
  font-size: 0.9rem;
  padding: 0.85rem;
  border-radius: 6px;
  transition: background 0.2s ease;
}

.understood-btn:hover {
  background: #8C6A28;
}
</style>

