<template>
  <span
    class="archived-mark"
    role="img"
    :aria-label="t('noteView.archiveLabel')"
    :title="t('noteView.archiveLabel')"
  >
    <AppIcon
      name="archive"
      :size="size"
    />
  </span>
</template>

<script setup lang="ts">
/**
 * @fileoverview Отметка архивного документа.
 */

import { useI18n } from 'vue-i18n';

import AppIcon from '@/shared/ui/AppIcon/AppIcon.vue';
import type { ArchivedMarkProps } from '@/entities/note/ui/ArchivedMark/props';

const { size = 18 } = defineProps<ArchivedMarkProps>();

const { t } = useI18n();
</script>

<style scoped>
.archived-mark {
  display: inline-flex;
  flex: none;
  color: var(--color-muted);
  align-self: center;
}
</style>
