// server/api/register.post.ts

import { users } from './_users'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  if (users[body.username]) {
    throw createError({ statusCode: 400, statusMessage: 'User exists' })
  }
  users[body.username] = body.password
  return { success: true }
})
