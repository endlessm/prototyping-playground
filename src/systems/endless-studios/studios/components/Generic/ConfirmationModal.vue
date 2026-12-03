<template>
  <ModalTemplate
    :id="id"
    modal-classes="rounded-2xl"
    @close="close"
    @click-outside="close"
  >
    <div class="modal-content w-96">
      <div class="modal-body">
        <p class="mt-6 font-medium text-h6 leading-h6 text-center">
          {{ body }}
          <slot></slot>
        </p>
      </div>
      <div class="modal-footer">
        <button
          v-if="cancelationBtnText"
          :id="`${id}-close-btn`"
          class="min-w-17.5 tailwind-btn py-3.25 px-3.25 tailwind-btn-transparent"
          @click="close"
        >
          {{ cancelationBtnText }}
        </button>
        <button
          :id="`${id}-save-btn`"
          class="min-w-17.5 tailwind-btn py-3.25 px-3.25 tailwind-btn-orange mr-2"
          @click="save"
        >
          {{ confirmationBtnText }}
        </button>
      </div>
    </div>
  </ModalTemplate>
</template>

<script>
import ModalTemplate from '~/components/Generic/ModalTemplate.vue'

export default {
  components: {
    ModalTemplate,
  },
  props: {
    id: {
      type: String,
      required: true,
    },
    body: {
      type: String,
      required: false,
      default: () => this.$t('are_you_sure'),
    },
    confirmationBtnText: {
      type: String,
      default: () => this.$t('confirm'),
    },
    cancelationBtnText: {
      type: String,
      default: '',
    },
  },
  emits: ['confirm', 'cancel'],
  methods: {
    save() {
      this.closeModals()
      this.$emit('confirm')
    },
    close() {
      this.closeModals()
      this.$emit('cancel')
    },
  },
}
</script>

<style scoped>
@reference "~/assets/css/main.css";
.center-modal {
  margin-top: 14.5%;
}

.preview-modal {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1000;
  height: 100vh;
  width: 100%;

  .header {
    height: 100%;

    .close {
      outline: none;
      color: #fff;
      font-size: 50px;
      position: absolute;
      top: 15%;
      right: 25%;
      @variant max-md {
        right: 10%;
      }
      @media screen and (max-height: 400px) {
        top: 5%;
      }
    }
  }

  iframe,
  img {
    width: 40%;
    height: auto;
    @media screen and (max-width: 1300px) {
      width: 50%;
      left: 25%;
    }
    @media screen and (max-width: 750px) {
      width: 55%;
      left: 22.5%;
    }
    @variant max-md {
      width: 80%;
      left: 10%;
    }
    position: fixed;
    top: 25%;
    left: 30%;
  }
}

.close {
  font-weight: 200 !important;
  color: white !important;
  text-shadow: none !important;
  opacity: 1 !important;
}
</style>
