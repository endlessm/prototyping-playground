<script setup lang="ts">
// A direction's editor: a small button that opens a form over the strip,
// for whoever may change the prototype. Saving empty text removes the
// direction. The page shows the saved text once the manifest follows the
// file, so nothing changes here until then.
const props = defineProps<{
  /** The button's name, such as "Edit direction from v04". */
  label: string
  /** The form's heading, such as "Direction from v04". */
  title: string
  text?: string
  save: (text: string) => Promise<unknown>
}>()
const { t } = useI18n()
const toast = useStudioToast()

const open = ref(false)
const saving = ref(false)
const state = reactive({ text: '' })
function toggle(next: boolean) {
  if (next) state.text = props.text ?? ''
  open.value = next
}

async function submit() {
  if (saving.value) return
  saving.value = true
  try {
    await props.save(state.text)
    open.value = false
  } catch (error) {
    toast.error(t('versions.directionFailed'), (error as Error).message)
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <UPopover
    :open="open"
    :content="{ side: 'top', align: 'start', sideOffset: 6 }"
    @update:open="toggle"
  >
    <UTooltip :text="label">
      <UButton
        size="xs"
        color="neutral"
        variant="ghost"
        icon="i-lucide-notebook-pen"
        :aria-label="label"
      />
    </UTooltip>
    <template #content>
      <UForm
        :state="state"
        :aria-label="title"
        class="flex w-80 flex-col gap-2 p-3"
        @submit="submit"
      >
        <UFormField :label="title" name="text">
          <UTextarea
            v-model="state.text"
            :rows="3"
            autoresize
            :maxrows="10"
            autofocus
            :placeholder="t('versions.directionPlaceholder')"
            class="w-full"
            @keydown.enter.ctrl.prevent="submit"
            @keydown.enter.meta.prevent="submit"
          />
        </UFormField>
        <div class="flex items-center justify-end gap-2">
          <UButton
            size="sm"
            color="neutral"
            variant="ghost"
            :label="t('versions.cancel')"
            @click="toggle(false)"
          />
          <UButton
            type="submit"
            size="sm"
            :label="saving ? t('versions.saving') : t('versions.save')"
            :loading="saving"
          />
        </div>
      </UForm>
    </template>
  </UPopover>
</template>
