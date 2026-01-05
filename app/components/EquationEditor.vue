<template>
  <div class="flex flex-col gap-4 max-w-xl mx-auto">
    <label class="flex items-center gap-2">
      <span>a</span>
      <input type="range" min="-5" max="5" step="0.1" v-model.number="math.a" />
      <span>{{ math.a.toFixed(1) }}</span>
    </label>

    <label class="flex items-center gap-2">
      <span>h</span>
      <input type="range" min="-5" max="5" step="0.1" v-model.number="math.h" />
      <span>{{ math.h.toFixed(1) }}</span>
    </label>

    <label class="flex items-center gap-2">
      <span>k</span>
      <input type="range" min="-5" max="5" step="0.1" v-model.number="math.k" />
      <span>{{ math.k.toFixed(1) }}</span>
    </label>

    <div class="mt-4 text-center text-lg">
      <span>
        f(x) = {{ math.a.toFixed(1) }}(x − {{ math.h.toFixed(1) }})² + {{ math.k.toFixed(1) }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useMathStore } from '../stores/math'
const math = useMathStore()
</script>
