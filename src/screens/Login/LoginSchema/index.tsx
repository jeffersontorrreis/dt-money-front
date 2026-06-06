import { z } from "zod";

export const LoginSchema = z.object({
    email: z.string().email("Email inválido"),
    password: z.string().min(6, "A senha deve conter no mínimo 6 caracteres")  
})

export type LoginSchemaType = z.infer<typeof LoginSchema>