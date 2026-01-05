// server/api/me.get.ts
export default defineEventHandler(async (event) => {
  const token = getHeader(event, 'authorization')?.replace('Bearer ', '')
  if (!token) throw createError({ statusCode: 401 })
  // For MVP, just return dummy user
  return { username: 'demo', token }
})
