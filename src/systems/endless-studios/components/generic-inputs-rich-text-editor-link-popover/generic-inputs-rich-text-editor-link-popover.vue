<!--
  The rich text editor's link button: the app's own components/Generic/inputs/RichTextEditorLinkPopover.vue, copied
  unchanged. Screens don't use this file: the app's RichTextEditor puts the button in its toolbar's `link` slot and
  passes it the editor. Without an editor, as in the Lab, this file brings its own with a sample link and puts the
  cursor on it, so the button shows active and, with `autoOpen`, its popover opens.
-->
<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import RichTextEditorLinkPopover from '~/components/Generic/inputs/RichTextEditorLinkPopover.vue';

const props = withDefaults(
  defineProps<{
    /** Opens the popover by itself when the cursor lands on a link, as the editor's bubble toolbar does. */
    autoOpen?: boolean;
    /** The sample link's address, shown in the popover's field. */
    href?: string;
    /** Puts the cursor on the link when the editor loads. Off, the cursor sits in plain text and the button stays off. */
    onLink?: boolean;
  }>(),
  { autoOpen: true, href: 'https://pixel-quest.example.com', onLink: true },
);

const lead = 'Play our level at ';
const content = ref('');
const html = computed(() => `<p>${lead}<a href="${props.href}">pixel-quest.example.com</a> and tell us what you think.</p>`);
watch(html, (value) => (content.value = value), { immediate: true });

const sampleEditor = ref<{ editor?: { chain: () => any } }>();

// The popover opens when the link becomes active, so the cursor moves onto it once the editor exists.
watch(
  () => sampleEditor.value?.editor,
  (editor) => {
    if (!editor || !props.onLink) return;
    setTimeout(() => editor.chain().focus().setTextSelection(1 + lead.length + 4).run(), 100);
  },
);
</script>

<template>
  <!-- The open popover floats outside the layout, so this keeps room for it on the Lab's stage. -->
  <div class="h-56 w-full">
    <UEditor
      ref="sampleEditor"
      v-slot="{ editor }"
      v-model="content"
      content-type="html"
      :image="false"
      :mention="false"
      :ui="{ root: 'w-full rounded-lg border border-default overflow-hidden', base: 'p-3 min-h-24' }"
    >
      <div class="flex border-b border-default px-2 py-1">
        <RichTextEditorLinkPopover :editor="editor" :auto-open="autoOpen" />
      </div>
    </UEditor>
  </div>
</template>
