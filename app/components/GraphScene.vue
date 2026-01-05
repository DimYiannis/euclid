<template>
  <ClientOnly>
    <TresCanvas clear-color="#111">
      
      <!--camera-->
      <TresPerspectiveCamera
        :position="[0, 5, 10]"
        :look-at="[0, 0, 0]"
        makeDefault
      />

     <!-- Lights -->
      <TresAmbientLight :intensity="1" />
      <TresDirectionalLight :position="[5, 10, 5]" :intensity="1" />

      <!-- Controls -->
      <OrbitControls />

      <!-- Debug axes -->
      <TresAxesHelper :args="[10]" />

      <!-- Curves -->
      <TresLine :points="userPoints" color="orange" linewidth="2" />
      <TresLine :points="goalPoints" color="gray" linewidth="1" />
    </TresCanvas>
  </ClientOnly>
</template>

<script setup lang="ts">
import { ref, watchEffect } from 'vue'
import { useMathStore } from '../stores/math'
import { OrbitControls } from '@tresjs/cientos'
const math = useMathStore()
const userPoints = ref<[number, number, number][]>([])
const goalPoints = ref<[number, number, number][]>([])

watchEffect(() => {
  const pts: [number, number, number][] = []
  for (let x = -5; x <= 5; x += 0.1) {
    pts.push([x, math.a*(x - math.h)**2 + math.k, 0])
  }
  userPoints.value = pts
})

watchEffect(() => {
  const pts: [number, number, number][] = []
  for (let x = -5; x <= 5; x += 0.1) {
    pts.push([x, math.goal.a*(x - math.goal.h)**2 + math.goal.k, 0])
  }
  goalPoints.value = pts
})
</script>
