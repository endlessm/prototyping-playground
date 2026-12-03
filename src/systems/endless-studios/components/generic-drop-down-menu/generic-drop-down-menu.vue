<!--
  The drop-down menu: the app's own components/Generic/DropDownMenu.vue, copied unchanged. Screens import
  `~/components/Generic/DropDownMenu.vue`, put the button in its `ddl_btn` slot and the menu in its default slot.
  Bare it has neither, so this file draws a game's download button and its files. The menu opens only on a click, and
  the Lab's Inspect catches clicks on the stage, so when `open` is on this file opens it through the component.
-->
<script setup lang="ts">
import { ref, watchPostEffect } from 'vue';
import DropDownMenu from '~/components/Generic/DropDownMenu.vue';

const props = withDefaults(
  defineProps<{
    /** Whether the menu starts open. A click on the button toggles it; a click outside closes it. */
    open?: boolean;
    /** The button's text. */
    label?: string;
  }>(),
  { open: true, label: 'Download Now' },
);

const files = [
  { id: 1, icon: 'i-lucide-file-archive', color: 'text-amber-500', name: 'pixel-quest-windows.zip', description: 'Pixel Quest for Windows' },
  { id: 2, icon: 'i-lucide-file-archive', color: 'text-amber-500', name: 'pixel-quest-mac.zip', description: 'Pixel Quest for Mac' },
  { id: 3, icon: 'i-lucide-file-text', color: 'text-red-500', name: 'design-document.pdf', description: 'Design document' },
];

const menu = ref<{ showDDL: boolean }>();
watchPostEffect(() => {
  if (menu.value) menu.value.showDDL = props.open;
});
</script>

<template>
  <!-- The menu floats below its button, so this keeps room for it on the Lab's stage. -->
  <div class="h-56">
    <DropDownMenu ref="menu">
      <template #ddl_btn>
        <button class="tailwind-btn tailwind-btn-orange px-3.75 py-2">{{ label }}</button>
      </template>

      <section class="absolute left-0 z-10 mt-2 min-w-50 rounded-md bg-white p-2 shadow-lg">
        <a
          v-for="file in files"
          :key="file.id"
          href="#"
          class="block rounded-md bg-white p-2 text-sm text-default no-underline hover:bg-gray-button-hover"
          @click.prevent
        >
          <div class="flex flex-row gap-2">
            <UIcon :name="file.icon" :class="[file.color, 'size-4 shrink-0 self-center']" />
            <div>
              <div class="font-semibold text-default">{{ file.description }}</div>
              <div class="text-xs">{{ file.name }}</div>
            </div>
          </div>
        </a>
      </section>
    </DropDownMenu>
  </div>
</template>
