<template>
  <div class="grid grid-cols-3 grid-rows-2 h-screen gap-2 p-2">
    <div class="col-span-2 border rounded">
      <GraphScene />
    </div>

    <div class="border rounded">
      <GoalPanel />
    </div>

    <div class="col-span-3 border rounded p-4">
      <EquationEditor />
    </div>
  </div>
</template>