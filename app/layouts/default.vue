<template>
  <div class="grid grid-cols-3 grid-rows-2 h-screen gap-2 p-2">
    <!-- Top Left: Live Visualization -->
    <div class="col-span-2 row-span-1 border rounded shadow">
      <GraphScene />
    </div>

    <!-- Top Right: Goal / Hint -->
    <div class="col-span-1 row-span-1 border rounded shadow">
      <GoalPanel />
    </div>

    <!-- Bottom: Equation Editor -->
    <div class="col-span-3 row-span-1 border rounded shadow p-4 overflow-auto">
      <EquationEditor />
    </div>
  </div>
</template>

