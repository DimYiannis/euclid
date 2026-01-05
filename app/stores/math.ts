import { defineStore } from 'pinia'

export const useMathStore = defineStore('math', {
  state: () => ({
    a: 1,
    h: 0,
    k: 0,
    // Goal/target values for hint panel
    goal: { a: 1, h: 2, k: 3 },
  }),
  actions: {
    setParams(params: { a?: number; h?: number; k?: number }) {
      if (params.a !== undefined) this.a = params.a
      if (params.h !== undefined) this.h = params.h
      if (params.k !== undefined) this.k = params.k
    },
  },
})
