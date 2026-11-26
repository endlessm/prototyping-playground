<template>
  <div :id="id" class="fixed inset-0 z-50">
    <Transition name="fade" appear>
      <div
        v-if="open"
        class="fixed inset-0"
        style="background: rgba(0, 0, 0, 0.3)"
        @click="close"
      ></div>
    </Transition>
    <Transition name="slide" appear @after-leave="$emit('after:leave')">
      <div
        v-if="open"
        class="absolute inset-y-0 right-0 panel"
        :style="`width: ${width}`"
      >
        <div class="w-full h-full flex flex-row">
          <!-- close button on the outside of the panel for tablet and desktop -->
          <div
            class="flex justify-center items-center mt-5 mr-5 w-10 h-10 rounded-full bg-white cursor-pointer drop-shadow-md panel__close-btn"
            @click="close"
          >
            <img
              id="task-modal-close-btn"
              src="~/assets/images/X.svg"
              class="w-2 h-2 cursor-pointer"
              alt=""
            />
          </div>

          <div class="flex-1 bg-white w-full h-screen overflow-auto">
            <!-- close button on the inside of the panel only for mobile -->
            <div
              class="flex justify-center items-center mt-5 ml-5 w-10 h-10 rounded-full cursor-pointer tablet:hidden drop-shadow-md bg-gray-300"
              @click="close"
            >
              <img
                id="task-modal-close-btn"
                src="~/assets/images/X-white.svg"
                class="w-2 h-2 cursor-pointer"
                alt=""
              />
            </div>

            <slot />
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script>
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'RightSlideModal',
  props: {
    id: {
      type: String,
      required: true,
    },
    open: {
      type: Boolean,
    },
    width: {
      type: String,
      default: '860px',
    },
  },
  emits: ['close', 'after:leave'],
  data() {
    return {
      mount: true,
    }
  },

  mounted() {
    document.body.style.overflow = 'hidden'
  },

  beforeUnmount() {
    document.body.style.overflow = 'auto'
  },

  methods: {
    close() {
      this.mount = false
      this.$emit('close')
    },
  },
})
</script>

<style scoped>
@reference "~/assets/css/main.css";
.panel {
  @variant max-tablet {
    width: 100% !important;
  }
}
.panel__close-btn {
  @variant max-tablet {
    display: none;
  }
}

.fade-enter-active,
.fade-leave-active {
  @apply transition ease-in-out duration-500;
}

.fade-enter,
.fade-leave-to {
  @apply opacity-0;
}

.slide-enter-active,
.slide-leave-active {
  @apply transition transform ease-in-out duration-500;
}

.slide-enter,
.slide-leave-to {
  @apply translate-x-full;
}
</style>
