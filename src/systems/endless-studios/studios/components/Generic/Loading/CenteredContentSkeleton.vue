<template>
  <div class="w-full grid grid-cols-12">
    <div class="col-start-3 col-end-11 md-max:col-start-1 md-max:col-span-12">
      <div class="mb-8">
        <h1 class="h-8 w-48 bg-gray-10 rounded loading-animation mb-4"></h1>
      </div>

      <div class="space-y-6">
        <div class="h-96 bg-gray-10 rounded-3xl loading-animation"></div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'CenteredContentSkeleton',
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
