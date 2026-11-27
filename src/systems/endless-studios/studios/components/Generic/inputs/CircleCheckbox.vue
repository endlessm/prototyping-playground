<template>
  <label class="checkbox-container">
    <input type="checkbox" :checked="checked" disabled />
    <span class="checkmark"></span>
  </label>
</template>

<script>
export default {
  props: {
    checked: {
      type: Boolean,
      default: false,
    },
  },
}
</script>

<style scoped>
.checkbox-container {
  display: inline-block;
  position: relative;
  width: 20px;
  height: 20px;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
}

.checkbox-container input {
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
}

.checkmark {
  position: absolute;
  top: 0;
  left: 0;
  height: 20px;
  width: 20px;
  border-radius: 50%;
  background-color: #fff;
  border: 1px solid #d0d1de;
  transition: background-color 0.3s;
}

.checkbox-container input:checked ~ .checkmark {
  border: none;
  background-color: #f68055;
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center center;
  background-image: url('~/assets/images/Icons/check.svg');
}

.checkmark:after {
  content: '';
  position: absolute;
  display: none;
}

.checkbox-container input:checked ~ .checkmark:after {
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
