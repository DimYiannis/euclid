<template>
  <tresLine :points="points" color="orange" />
</template>

<script setup lang="ts">
import { ref, watchEffect } from 'vue'
import { useMathStore } from '../stores/math'

const math = useMathStore()
const points = ref([[0,0,0],[1,1,0],[2,4,0]])

watchEffect(() => {
  const newPoints: [number, number, number][] = []
  for (let x=-5; x<=5; x+=0.1) {
    const y = math.a*(x - math.h)**2 + math.k
    newPoints.push([x, y, 0])
  }
  points.value = newPoints
})
</script>
