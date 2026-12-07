<!-- @studio-id 3k90s8k82mnks9yw -->
<!-- @lab-version 8x5spen6xtvp96a9 project-cards-game-info 4a5087452 -->
<template>
  <DefaultCard
    :title="title"
    :has-header="title !== ''"
    :has-footer="true"
    :has-image="!!imageUrl"
    :image-url="imageUrl"
  >
    <template #body>
      <section class="flex flex-col gap-y-3 card-body">
        <p
          v-if="tagLabel"
          class="game-tag capitalize"
          :style="{
            backgroundColor: tagBackgroundColor,
            color: tagColor || '#f76e40',
          }"
        >
          {{ tagLabel }}
        </p>
        <p v-if="name" class="text-base font-bold">{{ name }}</p>
        <p
          v-if="description"
          class="text-gray-light text-sm font-light leading-4.5 short-description"
        >
          {{ description }}
        </p>
        <section v-if="complexityLabel || techLabel" class="flex gap-x-2">
          <p
            v-if="complexityLabel"
            class="complex-tag rounded-lg text-xxs text-gray-2"
          >
            {{ complexityLabel }}
          </p>
          <p v-if="techLabel" class="tech-tag rounded-lg text-xxs text-gray-2">
            {{ techLabel }}
          </p>
        </section>
      </section>
    </template>
    <template #footer>
      <section class="flex items-center justify-between">
        <section>
          <p v-if="statusLabel" class="stage-tag">
            {{ statusLabel }}
          </p>
        </section>
        <section class="flex gap-x-5">
          <section v-if="membersCount" class="flex gap-x-1">
            <img src="~/assets/images/Icons/cards/members.svg" />
            <p class="text-xxs font-semibold text-gray-light">
              {{ membersCount }}
            </p>
          </section>
        </section>
      </section>
    </template>
  </DefaultCard>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { hexToRGB } from '~/plugins/custom/hexToRGB'
import DefaultCard from '~/components/shared/DefaultCard.vue'

const props = withDefaults(
  defineProps<{
    title?: string
    imageUrl?: string | null
    name?: string | null
    description?: string | null
    membersCount?: number
    tagLabel?: string
    tagColor?: string | null
    complexityLabel?: string | null
    techLabel?: string | null
    statusLabel?: string | null
  }>(),
  {
    title: '',
    imageUrl: '',
    name: '',
    description: '',
    membersCount: 0,
    tagLabel: '',
    tagColor: '',
    complexityLabel: '',
    techLabel: '',
    statusLabel: '',
  },
)

const tagBackgroundColor = computed(() =>
  props.tagColor ? hexToRGB(props.tagColor, 0.15) : 'rgba(255,117,76,.15)',
)
</script>

<style scoped>
@reference "~/assets/css/main.css";
.game-tag {
  font-size: 10px;
  @apply px-2 py-px rounded-md w-max inline;
}

.complex-tag,
.tech-tag {
  border: 1px solid #d0d1de;
  @apply px-2 py-1.5;
}

.stage-tag {
  border: 1px solid #d0d1de;
  @apply px-2 py-1 text-xxs font-semibold rounded-lg flex items-center gap-x-1;
}

.stage-tag::before {
  content: '';
  display: inline-block;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background-color: #27cea6;
}

.discover-card .card-body {
  @apply gap-y-1;
}

.discover-card .short-description {
  @apply text-xs;
}

.discover-card .short-description {
  min-height: 36px;
  line-height: 18px;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
</style>
