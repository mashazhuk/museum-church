<script setup lang="ts">
withDefaults(defineProps<{
  size?: number | string
  color?: string
  glow?: boolean
}>(), {
  size: 24,
  color: 'currentColor',
  glow: false
})
</script>

<template>
  <svg 
    :width="size" 
    :height="Number(size) * 1.35" 
    viewBox="0 0 24 32" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    :class="['orthodox-cross-svg', { 'glow-effect': glow }]"
  >
    <!-- Канонический православный восьмиконечный крест:
         - Вертикальный столб (древо Креста)
         - Верхняя короткая перекладина (титул с надписанием вины: I.Н.Ц.I.)
         - Средняя широкая перекладина (для распростертых рук Спасителя)
         - Нижняя косая перекладина (подножие: правый конец поднят, левый опущен)
    -->
    <!-- Вертикальный столб -->
    <line x1="12" y1="2" x2="12" y2="30" :stroke="color" stroke-width="2.2" stroke-linecap="round"/>
    
    <!-- Верхняя перекладина (титул) -->
    <line x1="7.5" y1="7" x2="16.5" y2="7" :stroke="color" stroke-width="2" stroke-linecap="round"/>
    
    <!-- Средняя перекладина (главная) -->
    <line x1="3" y1="14" x2="21" y2="14" :stroke="color" stroke-width="2.4" stroke-linecap="round"/>
    
    <!-- Нижняя перекладина (подножие: левый край опущен, правый поднят) -->
    <line x1="7" y1="24.5" x2="17" y2="21" :stroke="color" stroke-width="2" stroke-linecap="round"/>
  </svg>
</template>

<style scoped>
.orthodox-cross-svg {
  display: inline-block;
  vertical-align: middle;
  flex-shrink: 0;
  transition: filter 0.3s ease, transform 0.2s ease;
}

.glow-effect {
  filter: drop-shadow(0 0 6px rgba(212, 175, 55, 0.6));
}
</style>

