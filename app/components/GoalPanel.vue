<template>
  <TresCanvas :clear-color="'#111'" :camera="{position:[0,5,10]}">
    <TresOrbitControls />
    <tresLine :points="goalPoints" color="gray" />
  </TresCanvas>
</template>

<script setup lang="ts">
import { ref, watchEffect } from 'vue'
import { useMathStore } from '../stores/math'

const math = useMathStore()
const goalPoints = ref([[0,0,0],[1,0,0]])

watchEffect(() => {
  const newPoints: [number, number, number][] = []
  for (let x=-5; x<=5; x+=0.1) {
    const y = math.goal.a*(x - math.goal.h)**2 + math.goal.k
    newPoints.push([x, y, 0])
  }
  goalPoints.value = newPoints
})
</script>
