<script setup lang="ts">
  /**
   * @file Summaries.vue
   * @namespace src.modules.summaries.views
   * @description Summaries page: all-time and this month's counts, add form and table
   *
   * @component
   * @example
   * <Summaries />
   */

  import { computed } from 'vue';
  import { useSummaryStore } from '@/modules/summaries/store/summary.store';
  import AddItemForm from '@/shared/components/AddItemForm.vue';
  import Total from '@/shared/components/Total.vue';
  import Table from '@/shared/components/BaseTable.vue';
  import { filterByScope, monthKey } from '@/logic/export.logic';

  const summaryStore = useSummaryStore();
  // The page is mounted again on every visit, so the month is read fresh each time.
  const currentMonth = monthKey(new Date());
  const monthSummaries = computed(() => filterByScope(summaryStore.list, currentMonth));
</script>

<template>
  <div class="flex flex-col">
    <!-- items-end: circles grow with the count; the titles stay on one line. -->
    <div class="flex items-end justify-center gap-10">
      <Total title="Total" :items="summaryStore.list" tone="indigo" />
      <Total title="Este mes" :items="monthSummaries" />
    </div>

    <AddItemForm label="Nombre del resumen" @add="(name) => summaryStore.create(name)" />

    <div class="border-t border-slate-200 dark:border-slate-700/80 my-4" />

    <Table
      item-name="resumen"
      item-name-plural="resúmenes"
      :items="summaryStore.list"
      :is-reversed="summaryStore.isReversed"
      title-modal-view="Detalles del Resumen"
      message="No hay resúmenes disponibles."
      @delete-item="summaryStore.delete"
      @edit-item="(id, name, date) => summaryStore.update(id, { name, date })"
      @reverse="summaryStore.reverseList"
      @clear="summaryStore.clearAll"
    />
  </div>
</template>
