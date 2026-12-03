<template>
  <div class="input-section">
    <p v-if="title" class="input-section__title">{{ title }}</p>
    <select
      :id="id"
      :value="modelValue"
      class="input-section__field input-section__field__select"
      :class="selectInputClass"
      name=""
      :disabled="disabled"
      @input="handleInput"
    >
      <option
        v-if="placeholder"
        id="select-one-ddl-place-holder"
        class="input-section__field__options"
        :value="placeholderValue"
        disabled
        selected
      >
        {{ placeholder }}
      </option>
      <option
        v-for="option in options"
        :id="`select-one-ddl-option-${option[trackBy]}`"
        :key="option[trackBy]"
        :selected="isSelected(option[trackBy])"
        :disabled="option.disabled"
        class="input-section__field__options"
        :value="option[trackBy]"
      >
        {{ option[label] }}
      </option>
    </select>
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
    title: {
      type: String,
      required: false,
      default: '',
    },
    modelValue: {
      type: [String, Number],
      required: true,
    },
    placeholder: {
      type: String,
      required: false,
      default: 'Select',
    },
    placeholderValue: {
      type: [String, Number],
      required: false,
      default: null,
    },
    options: {
      type: Array,
      required: true,
    },
    label: {
      type: String,
      required: true,
    },
    trackBy: {
      type: String,
      required: true,
    },
    errorMessage: {
      type: String,
      default: '',
    },
    selectInputClass: {
      type: String,
      required: false,
      default: 'border',
    },
    disabled: {
      type: Boolean,
      default: false,
      required: false,
    },
  },
  emits: ['update:modelValue', 'input'],
  methods: {
    isSelected(optionValue) {
      return optionValue === this.modelValue
    },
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
  @apply w-full px-3 py-4 rounded-lg font-medium text-caption-1 leading-caption-1 text-gray-light bg-white;
  &:focus {
    outline: 0;
  }
}
.input-section__field__options {
  @apply font-medium text-caption-1 leading-caption-1 text-gray-light bg-white;
}
.input-section__field__error {
  @apply font-thin text-body-small leading-body-small text-red-800;
}
</style>
