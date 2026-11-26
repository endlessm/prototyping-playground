<template>
  <div>
    <div class="custom-checkbox">
      <input
        :id="id"
        :checked="modelValue"
        :name="name"
        class="checkbox cursor-pointer disabled:cursor-not-allowed"
        type="checkbox"
        :disabled="disabled"
        @input="handleInput"
      />
      <div
        :class="{
          checkmark: true,
          [additionalClass]: Boolean(additionalClass),
        }"
      ></div>
    </div>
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
      type: Boolean,
    },
    disabled: {
      type: Boolean,
      required: false,
      default: false,
    },
    additionalClass: {
      required: false,
      type: String,
      default: '',
    },
    name: {
      required: false,
      type: String,
      default: '',
    },
  },
  emits: ['update:modelValue', 'input'],
  methods: {
    handleInput(event) {
      this.$emit('update:modelValue', event.target.checked)
      this.$emit('input', event.target.checked)
    },
  },
}
</script>

<style scoped>
@reference "~/assets/css/main.css";
.custom-checkbox {
  @apply relative w-4 h-4 mr-4 rounded;
  border: 2px solid rgba(228, 228, 228, 0.49776);
  input {
    @apply absolute opacity-0;
    top: -0.5px;
    left: -0.25px;
    z-index: 1;
  }
}

.checkmark {
  @apply absolute -top-0.5 -left-0.5 right-0 w-4 h-4 rounded;
  &::after {
    content: '';
    position: absolute;
    display: none;
  }
}

.checkmark::after {
  left: 6px;
  top: 3px;
  width: 5px;
  height: 9px;
  border: solid white;
  border-width: 0 2px 2px 0;
  -webkit-transform: rotate(45deg);
  -ms-transform: rotate(45deg);
  transform: rotate(45deg);
}

.custom-checkbox input:checked ~ .checkmark {
  @apply bg-purple-primary;
}

.custom-checkbox input:checked ~ .orange-background {
  @apply bg-orange-endless;
}

.custom-checkbox input:checked ~ .checkmark:after {
  display: block;
}
</style>
