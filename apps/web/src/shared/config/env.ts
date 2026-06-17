import { z } from 'zod'

const apiUrlSchema = z.union([
  z.string().url(),
  z.string().regex(/^\//, 'Must be an absolute URL or root-relative path'),
])

const envSchema = z.object({
  VITE_API_URL: apiUrlSchema,
})

const parsed = envSchema.safeParse(import.meta.env)

if (!parsed.success) {
  console.error('Invalid environment variables:', parsed.error.flatten().fieldErrors)
  throw new Error('Invalid environment variables')
}

export const env = parsed.data
