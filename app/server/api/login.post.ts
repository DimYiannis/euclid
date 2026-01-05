// server/api/login.post.ts

import { users } from './_users'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const password = users[body.username]
  if (!password || password !== body.password) {
    throw createError({ statusCode: 401, statusMessage: 'Invalid credentials' })
  }
  // Simple token
  const token = Math.random().toString(36).substring(2)
  return { token }
})
