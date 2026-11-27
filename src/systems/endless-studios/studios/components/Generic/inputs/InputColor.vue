<template>
  <div class="input-section">
    <p :class="`input-section__title ${titleStylingClass}`">
      {{ title }}
    </p>

    <section class="relative">
      <section :class="`input-section__field ${classes}`">
        <button
          class="w-full h-full"
          :style="{ backgroundColor: modelValue }"
          @click="showColorContainer($event)"
        ></button>
      </section>
      <section
        v-if="showColors"
        class="grid grid-cols-6 gap-2 w-full absolute p-2 bg-white mt-2 rounded-lg border"
      >
        <section
          v-for="color in colors"
          :key="color"
          :style="{ backgroundColor: color }"
          class="w-full h-4 col-span-2 cursor-pointer"
          @click="handleInput(color)"
        ></section>
      </section>
    </section>
  </div>
</template>

<script>
export default {
  props: {
    title: {
      type: String,
      default: '',
    },
    classes: {
      type: String,
      required: false,
      default: '',
    },
    modelValue: {
      type: undefined,
      required: true,
    },
    titleStylingClass: { type: String, default: '' },
    colors: {
      type: Array,
      default: () => [],
    },
  },
  emits: ['update:modelValue', 'input'],
  data() {
    return {
      showColors: false,
    }
  },
  methods: {
    addListener() {
      const body = document.getElementById('project-modal')
      body.addEventListener('click', () => {
        if (this.showColors) this.showColors = false
      })
    },
    handleInput(color) {
      this.$emit('update:modelValue', color)
      this.$emit('input', color)
      this.showColors = false
    },
    showColorContainer(event) {
      event.preventDefault()
      event.stopPropagation()
      this.showColors = true
      this.addListener()
    },
  },
}
</script>

<style scoped>
@reference "~/assets/css/main.css";
.input-section {
  width: 100%;
}
.input-section__margin-right {
  @apply mr-8;
  @variant max-xsm {
    @apply mr-0;
  }
}
.input-section__title {
  @apply mb-2 font-medium text-caption-2 leading-caption-2 text-gray-light;
}
.input-section__field {
  @apply w-full p-2 rounded-lg border font-medium text-caption-1 leading-caption-1 text-gray-light;
  height: 52px;
  background: transparent;
  &:focus {
    outline: 0;
  }
}

.colors-container {
  display: grid;
  /* grid-template-columns: repeat(3, 1fr); */
}
</style>
