<template>
  <article>
    <input
      :id="id"
      class="toggle"
      :checked="modelValue"
      type="checkbox"
      :disabled="disabled"
      @change="handleChange"
    />
    <label :for="id"></label>
  </article>
</template>

<script>
export default {
  props: {
    id: {
      type: String,
      default: 'toggle-switch',
    },
    modelValue: {
      type: Boolean,
      default: false,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
  },
  emits: ['update:modelValue', 'input'],
  methods: {
    handleChange(event) {
      this.$emit('update:modelValue', event.target.checked)
      this.$emit('input', event.target.checked)
    },
  },
}
</script>

<style scoped>
.toggle {
  display: none;
}

.input[type='checkbox'] {
  height: 0;
  width: 0;
  visibility: hidden;
}

label {
  cursor: pointer;
  text-indent: -9999px;
  width: 47px;
  height: 24px;
  background: #fff;
  display: block;
  border-radius: 100px;
  position: relative;
  border: 1px solid #dcdce9;
}

label:after {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 19px;
  height: 18px;
  background: #b2b3bd;
  border-radius: 90px;
  transition: 0.3s;
}

input:checked + label:after {
  background-color: #ff754c;
}

input:checked + label:after {
  left: calc(100% - 2px);
  transform: translateX(-100%);
}

label:active:after {
  width: 24px;
}
</style>
