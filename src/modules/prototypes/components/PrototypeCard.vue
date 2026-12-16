<script setup lang="ts">
import CollectionCard from '../../../../app/components/CollectionCard.vue'
import ContributorAvatar from '../../../../app/components/ContributorAvatar.vue'
import type { ManifestPrototype } from '../../../../app/composables/useManifest'
import { firstName, makerOf, PROTOTYPE_ICON } from '../utils/gallery'
import PrototypeMenu from './PrototypeMenu.vue'

// A prototype's card in the gallery: the picture of its first view (or a
// placeholder of the same size), its title, who made it (photo and first
// name) and when. It opens the prototype.
const props = defineProps<{ prototype: ManifestPrototype; grouped?: boolean }>()
const manifest = await useManifest()
const maker = computed(() => makerOf(manifest.value, props.prototype))
const tints = [
  'bg-violet-100',
  'bg-orange-100',
  'bg-amber-100',
  'bg-sky-100',
  'bg-emerald-100',
  'bg-rose-100',
]
const tint = computed(
  () =>
    tints[
      [...props.prototype.title].reduce(
        (total, char) => total + char.charCodeAt(0),
        0,
      ) % tints.length
    ],
)
</script>

<template>
  <CollectionCard
    :to="`/prototypes/${prototype.id}`"
    :icon="PROTOTYPE_ICON"
    :title="prototype.title"
    :archived="prototype.status === 'archived'"
    :image="prototype.thumbnail?.url ?? null"
  >
    <template v-if="grouped" #placeholder>
      <div
        aria-hidden="true"
        class="absolute inset-0 grid place-items-center p-5"
        :class="tint"
      >
        <div
          class="flex h-full w-full flex-col gap-1.5 rounded-md bg-default/95 p-3 shadow-sm"
        >
          <span class="h-1.5 w-2/5 rounded-full bg-accented" />
          <span class="h-1 w-4/5 rounded-full bg-elevated" />
          <span class="flex-1 rounded-sm bg-elevated" />
        </div>
      </div>
    </template>
    <template v-if="!grouped || prototype.created" #meta>
      <ContributorAvatar
        v-if="!grouped"
        :name="maker.name"
        :github="maker.github"
        :avatar="maker.avatar"
      />
      <span v-if="!grouped" class="truncate">{{ firstName(maker.name) }}</span>
      <span v-if="prototype.created" class="shrink-0">
        <template v-if="!grouped">· </template
        >{{ formatDate(prototype.created) }}
      </span>
    </template>
    <template #menu>
      <PrototypeMenu :prototype="prototype" />
    </template>
  </CollectionCard>
</template>
