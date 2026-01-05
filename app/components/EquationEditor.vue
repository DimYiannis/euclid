<template>
  <div class="flex flex-col gap-2 max-w-md mx-auto">
    <label>a: <input type="range" min="-5" max="5" step="0.1" v-model.number="math.a" /></label>
    <label>h: <input type="range" min="-5" max="5" step="0.1" v-model.number="math.h" /></label>
    <label>k: <input type="range" min="-5" max="5" step="0.1" v-model.number="math.k" /></label>
    <div class="mt-2">
      <span>Equation: f(x) = {{math.a}}(x - {{math.h}})^2 + {{math.k}}</span>
    </div>
  </div>
</template>

<script setup>
    const math = useMathStore()
</script>
