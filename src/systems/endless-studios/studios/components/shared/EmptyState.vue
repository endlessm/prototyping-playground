<script setup lang="ts">
withDefaults(
  defineProps<{
    title?: string
    subtitle1?: string
    subtitle2?: string
    buttonText?: string
    hasButton?: boolean
  }>(),
  {
    title: '',
    subtitle1: '',
    subtitle2: '',
    buttonText: '',
    hasButton: false,
  },
)

const emit = defineEmits<{
  actionButton: []
}>()
</script>

<template>
  <section class="flex flex-col items-center no-projects-container mb-10">
    <img src="~/assets/images/Icons/hands.svg" />
    <p class="font-bold mt-5 text-lg text-center">{{ title }}</p>
    <p class="mt-2 text-sm text-center">
      {{ subtitle1 }}
    </p>
    <p class="text-sm text-center">{{ subtitle2 }}</p>
    <button
      v-if="hasButton"
      class="mt-3 py-2.5 px-6 font-medium text-xs text-white bg-orange-primary rounded-lg no-underline"
      @click="emit('actionButton')"
    >
      {{ buttonText }}
    </button>
  </section>
</template>

<style scoped>
@reference "~/assets/css/main.css";
.no-projects-container {
  margin-inline: auto;
  border: 1px dashed #d5d5d9;
  @apply rounded-3xl py-14 px-4 w-full;
}
</style>
