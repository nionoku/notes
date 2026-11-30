<template>
  <span
    class="app-icon"
    :style="iconStyle"
    aria-hidden="true"
  ></span>
</template>

<script setup lang="ts">
/**
 * @fileoverview Иконки интерфейса из отдельных SVG-файлов.
 */

import { computed } from 'vue';

import type { AppIconProps } from '@/shared/ui/AppIcon/props';

const { name, size = 20 } = defineProps<AppIconProps>();

const iconUrl = computed(() => `${import.meta.env.BASE_URL}icons/${name}.svg`);

const iconStyle = computed<Record<string, string>>(() => ({
  '--icon-url': `url("${iconUrl.value}")`,
  inlineSize: `${size}px`,
  blockSize: `${size}px`,
}));
</script>

<style scoped>
.app-icon {
  display: inline-block;
  flex: none;
  background-color: currentcolor;
  mask: var(--icon-url) no-repeat center / contain;
  vertical-align: middle;
  pointer-events: none;
  forced-color-adjust: none;
}
</style>
