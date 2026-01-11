import { z } from 'zod';

const envsSchema = z.object({
    CLIENT_ID: z.string().min(1),
    CLIENT_SECRET: z.string().min(1),
    BASE_URL: z.string().min(1),
    CORE_SOCKET_URL: z.string().min(1),
})

export const envs = Object.freeze(envsSchema.parse(process.env));