<script setup lang="ts">
import type { PropType } from 'vue'
import defaultCover from '~/assets/images/profile-cover.svg'
import RestrictedButton from '../Generic/RestrictedButton.vue'
import { UserProfileImagesPermission } from '~/types/permissions'

defineEmits(['edit-cover', 'vpc-granted'])

const props = defineProps({
  coverImage: {
    type: String,
    default: '',
  },
  canEdit: {
    type: Boolean,
    required: true,
  },
  coverPermission: {
    type: String as PropType<UserProfileImagesPermission>,
    required: true,
  },
})

const backgroundImage = computed(() => {
  return props.coverImage
    ? `url("${props.coverImage}")`
    : `url("${defaultCover}")`
})
</script>

<template>
  <section
    class="h-75 rounded-xl p-6"
    :style="{
      backgroundImage,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    }"
  >
    <RestrictedButton
      v-if="canEdit"
      :vpc="
        coverPermission ===
        UserProfileImagesPermission.PARENTAL_CONSENT_REQUIRED
      "
      :vpc-action="$t('edit_cover')"
      color="neutral"
      variant="outline"
      @vpc-granted="$emit('vpc-granted')"
      @click="$emit('edit-cover')"
    >
      {{ $t('edit_cover') }}
    </RestrictedButton>
  </section>
</template>
