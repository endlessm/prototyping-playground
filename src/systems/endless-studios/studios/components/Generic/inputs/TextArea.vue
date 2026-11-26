<template>
  <div class="input-section">
    <p class="input-section__title">{{ title }}</p>
    <textarea
      :id="id"
      :value="modelValue"
      class="input-section__field"
      :rows="rows"
      :placeholder="placeholder"
      @input="handleInput"
    />
    <p v-if="errorMessage" class="input-section__field__error">
      <i class="ml-2 mr-1 far fa-times-circle text-red-800"></i>
      {{ errorMessage }}
    </p>
  </div>
</template>

<script>
export default {
  props: {
    id: {
      type: String,
      required: true,
    },

    modelValue: {
      type: String,
      required: true,
    },
    placeholder: {
      type: String,
      required: true,
    },
    rows: {
      type: String,
      required: false,
      default: '1',
    },
    title: {
      type: String,
      required: false,
      default: '',
    },
    errorMessage: {
      type: String,
      required: false,
      default: '',
    },
  },
  emits: ['update:modelValue', 'input'],
  methods: {
    handleInput(event) {
      this.$emit('update:modelValue', event.target.value)
      this.$emit('input', event.target.value)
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
  form-sizing: content;
  @apply w-full px-3 py-5 rounded-lg border font-medium text-caption-1 leading-caption-1;
  &:focus {
    outline: 0;
  }
}
.input-section__field__error {
  @apply font-thin text-body-small leading-body-small text-red-800;
}
</style>
