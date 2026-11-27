<template>
  <div class="w-full flex flex-col">
    <section class="flex gap-10 justify-between items-start mb-5">
      <h1 class="h-8 w-32 bg-gray-10 rounded loading-animation"></h1>
      <div class="h-10 w-52 bg-gray-10 rounded-xl loading-animation"></div>
    </section>

    <section class="w-full mb-6">
      <div class="h-96 bg-gray-10 rounded-3xl loading-animation"></div>
    </section>
  </div>
</template>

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
