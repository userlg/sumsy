<script setup lang="ts">
  /**
   * @file Total.vue
   * @namespace src.shared.components
   * @description Animated counter of a list's length
   *
   * @component
   * @example
   * <Total title="Resúmenes" :items="summaryStore.list" />
   * <Total title="Extras" :items="extraCases" tone="pink" />
   * <Total title="Total" :items="caseStore.list" tone="indigo" />
   */

  import { computed, reactive, watch } from 'vue';
  import gsap from 'gsap';

  const props = defineProps<{
    title: string;
    /** The list to count; any change to it (add, delete, ASC/DESC) replays the animation. */
    items: unknown[];
    /** blue: this month (default); indigo: all-time total; pink: extra cases. */
    tone?: 'blue' | 'indigo' | 'pink';
  }>();

  /**
   * Circle and number grow with the digits of the final count, so 5 and 50000 both fit
   * (the animation's passing values never change the size).
   */
  const SIZES = [
    { maxDigits: 3, circle: 'size-20', number: 'text-3xl' },
    { maxDigits: 4, circle: 'size-24', number: 'text-3xl' },
    { maxDigits: 5, circle: 'size-28', number: 'text-2xl' },
    { maxDigits: Infinity, circle: 'size-32', number: 'text-2xl' },
  ] as const;
  const size = computed(() => {
    const digits = String(props.items.length).length;
    return SIZES.find((step) => digits <= step.maxDigits)!;
  });

  const TONES = {
    blue: 'border-blue-500 dark:border-blue-400 shadow-blue-500/10',
    indigo: 'border-indigo-500 dark:border-indigo-400 shadow-indigo-500/10',
    pink: 'border-pink-500 dark:border-pink-400 shadow-pink-500/10',
  } as const;

  const tweened = reactive({ number: 0 });

  // Any change to the list (add, delete, ASC/DESC) spins the counter up to 50 (75 when the
  // total is already 50) and settles on the real total.
  watch(
    () => props.items,
    (newVal) => {
      gsap.killTweensOf(tweened);
      gsap
        .timeline()
        .to(tweened, {
          duration: 0.3,
          number: newVal.length == 50 ? 75 : 50,
          ease: 'power1.in',
        })
        .to(tweened, {
          duration: 0.5,
          number: newVal.length,
          ease: 'power2.inOut',
        });
    },
    { immediate: true, deep: true }
  );
</script>

<template>
  <div class="flex flex-col items-center justify-center space-y-2 cursor-default">
    <!-- Circle-->
    <div
      :class="[
        'relative flex shrink-0 items-center justify-center rounded-full border-4 bg-white dark:bg-slate-800 shadow-md transition-[transform,box-shadow] duration-300 hover:scale-105 hover:shadow-lg',
        size.circle,
        TONES[tone ?? 'blue'],
      ]"
    >
      <span :class="['font-bold tabular-nums text-slate-800 dark:text-slate-100', size.number]">
        {{ tweened.number.toFixed(0) }}
      </span>
    </div>

    <!-- Title -->
    <h2 class="text-sm font-medium text-slate-600 dark:text-slate-300 text-center">
      {{ props.title }}
    </h2>
  </div>
</template>
