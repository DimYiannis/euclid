<template>
  <TresCanvas :clear-color="'#0f172a'" :camera="{position:[0,5,10]}">
    <TresOrbitControls />

    <!-- Axes -->
    <TresMesh>
      <TresBoxGeometry :args="[0.1,10,0.1]" />
      <TresMeshStandardMaterial color="white" />
    </TresMesh>

    <!-- Function Curve -->
    <FunctionCurve />
  </TresCanvas>
</template>

<script setup>
import { FunctionCurve } from './FunctionCurve.vue'
</script>
