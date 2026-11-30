<template>
  <span
    class="task-list-mark"
    :class="{ 'task-list-mark--complete': complete }"
    role="img"
    :aria-label="label"
    :title="label"
  >
    <AppIcon
      :name="complete ? 'list-done' : 'checkbox-list'"
      :size="size"
    />
  </span>
</template>

<script setup lang="ts">
/**
 * @fileoverview Отметка документа-списка задач.
 */

import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

import AppIcon from '@/shared/ui/AppIcon/AppIcon.vue';
import type { TaskListMarkProps } from '@/entities/note/ui/TaskListMark/props';

const { complete = false, size = 18 } = defineProps<TaskListMarkProps>();

const { t } = useI18n();
const label = computed(() => t(complete ? 'task.listComplete' : 'task.list'));
</script>

<style scoped>
.task-list-mark {
  display: inline-flex;
  flex: none;
  align-self: center;
  color: var(--color-accent);
}

.task-list-mark--complete {
  color: var(--color-muted);
}
</style>
