<template>
  <div class="mb-6">
    <div class="p-6 border rounded-lg bg-white">
      <div @click="toggleComponentState('Accordion-' + index)">
        <h2
          class="w-full flex justify-between items-start no-underline hover:no-underline border-none cursor-pointer"
        >
          <span
            class="my-auto pr-6 font-semibold text-h6 leading-h6 text-black-primary"
            >{{ header }}</span
          >

          <div>
            <img class="mt-2" :src="isOpen ? upArrow : downArrow" />
          </div>
        </h2>
      </div>

      <div
        :id="'Accordion-' + index"
        class="pr-6 body font-normal open__animation"
      >
        <RichText :html="content" />
      </div>
    </div>
  </div>
</template>

<script setup>
import downArrow from '~/assets/images/down-arrow.svg'
import upArrow from '~/assets/images/up-arrow.svg'
</script>

<script>
import RichText from '~/components/Generic/RichText.vue'

export default {
  components: { RichText },
  props: {
    open: {
      type: Boolean,
      required: false,
      default: false,
    },
    index: {
      type: Number,
      required: true,
    },
    header: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      isOpen: false,
    }
  },
  mounted() {
    if (this.open) {
      this.toggleComponentState('Accordion-' + this.index)
    }
  },
  methods: {
    toggleComponentState(id) {
      const contentDiv = document.getElementById(id)
      if (contentDiv) {
        if (contentDiv.style.maxHeight) {
          contentDiv.style.maxHeight = null
          contentDiv.style.marginTop = null
        } else {
          contentDiv.style.maxHeight = contentDiv.scrollHeight + 'px'
          contentDiv.style.marginTop = '20px'
        }
      }
      this.isOpen = !this.isOpen
    },
  },
}
</script>

<style scoped>
.open__animation {
  max-height: 0px;
  overflow: hidden;
  transition: max-height 0.4s ease-out;
}

.body {
  font-weight: 400 !important;
}
</style>
