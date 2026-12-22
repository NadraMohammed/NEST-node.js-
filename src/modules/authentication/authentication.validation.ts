import { z } from 'zod'

export const login = z.strictObject({
    email: z.string().email(),
    password: z.string().min(6),
    fcm: z.string().optional(),
})