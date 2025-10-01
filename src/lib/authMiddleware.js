// lib/authMiddleware.ts
import { cookies } from 'next/headers'
import { verify } from 'jsonwebtoken'

export const verifyTokenOrThrow = () => {
  const token = cookies().get('token')?.value
  if (!token) throw new Response(JSON.stringify({ message: 'Token missing' }), { status: 401 })

  try {
    const user = verify(token, process.env.JWT_SECRET)
    return { user }
  } catch {
    throw new Response(JSON.stringify({ message: 'Invalid token' }), { status: 403 })
  }
}
