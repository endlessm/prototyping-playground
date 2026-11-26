<template>
  <div class="media-frame">
    <iframe
      v-if="video"
      :id="id"
      width="100%"
      :height="height"
      :class="classes"
      :src="videoUrl"
      frameborder="0"
      allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
      allowfullscreen
      @load="$emit('load')"
    />
    <div v-else>
      <img
        :id="id ? id : ''"
        :src="resolveImage(image)"
        class="w-full object-cover rounded-2xl"
        :class="classes"
      />
    </div>
  </div>
</template>

<script>
export default {
  props: {
    height: {
      type: String,
      required: false,
      default: '448',
    },
    video: {
      type: String,
      required: false,
      default: null,
    },
    image: {
      type: String,
      required: false,
      default: null,
    },
    id: {
      type: String,
      default: null,
    },
    classes: {
      type: String,
      required: false,
      default: '',
    },
  },
  emits: ['load'],
  computed: {
    videoUrl() {
      if (!this.video.includes('https://')) {
        return `https://${this.video}`
      }
      return this.video
    },
  },
  watch: {
    height() {
      if (this.id && this.height) {
        const image = document.getElementById(this.id)
        if (image) {
          image.style.height = this.height + 'px'
        }
      }
    },
  },
  mounted() {
    if (this.id && this.height) {
      const image = document.getElementById(this.id)
      if (image) {
        image.style.height = this.height + 'px'
      }
    }
  },
}
</script>

<style scoped>
@reference "~/assets/css/main.css";
.media-frame {
  @apply w-full rounded-4xl;
}
</style>
