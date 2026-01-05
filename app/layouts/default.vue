<template>
  <div class="grid grid-cols-3 grid-rows-2 h-screen gap-2 p-2">
    <!-- Top Left: Graph -->
    <div class="col-span-2 row-span-1 border rounded shadow h-full bg-black">
      <GraphScene />
    </div>

    <!-- Top Right: Hint/Goal Info -->
    <div class="col-span-1 row-span-1 border rounded shadow h-full bg-gray-900 text-white p-2">
      <p>Try to match the ghost curve (gray) by adjusting sliders below.</p>
    </div>

    <!-- Bottom: Sliders / Equation -->
    <div class="col-span-3 row-span-1 border rounded shadow p-4 overflow-auto bg-gray-800 text-white">
      <FunctionCurve />
    </div>
  </div>
</template>

<script setup>
import GraphScene from '../components/GraphScene.vue'
import FunctionCurve from '../components/FunctionCurve.vue'
</script>
