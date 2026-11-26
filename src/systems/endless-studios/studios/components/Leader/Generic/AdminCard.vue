<template>
  <section
    class="flex flex-col gap-y-7 col-span-12 md:col-span-6 lg:col-span-3 rounded-xl bg-white p-4 border-1 border-gray-200 cursor-pointer"
    @click="onCardClick"
  >
    <section
      v-if="iconComponent"
      class="container-icon rounded-full w-10 h-10 p-2 flex items-center justify-center"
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

<script>
import { defineAsyncComponent, markRaw } from 'vue'
export default {
  props: {
    title: {
      type: String,
      required: false,
      default: '',
    },
    description: {
      type: String,
      required: false,
      default: '',
    },
    icon: {
      type: String,
      required: false,
      default: '',
    },
    url: {
      type: String,
      required: false,
      default: '',
    },
    onClick: {
      type: Function,
      required: false,
      default: null,
    },
  },
  data() {
    return {
      iconComponent: null,
    }
  },
  created() {
    this.iconComponent = markRaw(
      defineAsyncComponent(() =>
        this.icon ? import(`~/components/SVG/shared/${this.icon}.vue`) : null,
      ),
    )
  },
  methods: {
    onCardClick() {
      if (typeof this.onClick === 'function') {
        this.onClick()
      } else if (this.url) {
        this.$router.push(this.url)
      }
    },
  },
}
</script>

<style scoped>
@reference "~/assets/css/main.css";
.container-icon {
  @apply bg-orange-primary/15;
}
</style>
