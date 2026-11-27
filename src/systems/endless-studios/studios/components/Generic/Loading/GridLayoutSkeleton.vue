<template>
  <div class="w-full">
    <div
      class="mb-5 flex items-center justify-between tablet-max:mb-5 tablet-max:pt-6"
    >
      <h1 class="h-8 w-32 bg-gray-10 rounded loading-animation"></h1>
      <div class="h-10 w-40 bg-gray-10 rounded-xl loading-animation"></div>
    </div>

    <div class="mb-10 grid grid-cols-8 gap-6">
      <div
        class="col-span-2 md-max:col-span-8 h-48 bg-gray-10 rounded-3xl loading-animation"
      ></div>
      <div
        class="col-span-2 md-max:col-span-8 h-48 bg-gray-10 rounded-3xl loading-animation"
      ></div>
      <div
        class="col-span-2 md-max:col-span-8 h-48 bg-gray-10 rounded-3xl loading-animation"
      ></div>
      <div
        class="col-span-2 md-max:col-span-8 h-48 bg-gray-10 rounded-3xl loading-animation"
      ></div>
      <div
        class="col-span-2 md-max:col-span-8 h-48 bg-gray-10 rounded-3xl loading-animation"
      ></div>
      <div
        class="col-span-2 md-max:col-span-8 h-48 bg-gray-10 rounded-3xl loading-animation"
      ></div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'GridLayoutSkeleton',
}
</script>

<style scoped>
.loading-animation {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
}

@keyframes loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>
