<script setup lang="ts">
// Stand-in for components/Leader/Generic/AdminCard.vue, which loads its icon with a computed import
// (`~/components/SVG/shared/${icon}.vue`). Studio's import check refuses imports it can't read, so the copy can't
// build here. This draws the same card and finds the icon among the copied SVG/shared files, by name; an icon not
// copied yet shows no icon.
import { computed, defineAsyncComponent, markRaw, type Component } from 'vue';
import { useRouter } from './navigation';

const props = withDefaults(
  defineProps<{
    title?: string;
    description?: string;
    icon?: string;
    url?: string;
    onClick?: (() => void) | null;
  }>(),
  { title: '', description: '', icon: '', url: '', onClick: null },
);

const icons = import.meta.glob<{ default: Component }>('../studios/components/SVG/shared/*.vue');
const router = useRouter();

const iconComponent = computed(() => {
  const load = props.icon ? icons[`../studios/components/SVG/shared/${props.icon}.vue`] : undefined;
  return load ? markRaw(defineAsyncComponent(load)) : null;
});

function onCardClick() {
  if (typeof props.onClick === 'function') props.onClick();
  else if (props.url) router.push(props.url);
}
</script>

<template>
  <section
    class="flex flex-col gap-y-7 col-span-12 md:col-span-6 lg:col-span-3 rounded-xl bg-white p-4 border-1 border-gray-200 cursor-pointer"
    @click="onCardClick"
  >
    <section
      v-if="iconComponent"
      class="bg-orange-primary/15 rounded-full w-10 h-10 p-2 flex items-center justify-center"
    >
      <component :is="iconComponent" fill="#FF754C" />
    </section>
    <section class="flex flex-col gap-2">
      <p class="text-sm font-bold">{{ title }}</p>
      <p class="text-xs text-gray-light">
        {{ description }}
      </p>
    </section>
  </section>
</template>
