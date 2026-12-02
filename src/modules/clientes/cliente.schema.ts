import { z } from 'zod'

export const clienteSchema = z.object({
    nome: z.string().min(3, "Nome deve ter pelo menos 3 caracteres"),
    telefone: z.string({
        error: (issue) =>
            issue === undefined
                ? "O telefone é obrigatório"
                : "O telefone deve ser um texto"
    })
        .max(11)
        .min(10)
        .transform((val) => val.replace(/\D/g, ''))
        .refine((val) => /^[1-9]{2}(?:[2-8]|9[1-9])[0-9]{7}$/.test(val), {
            error: 'Telefone inválido. Informe o DDD + número (10 ou 11 dígitos)',
        }),
    restauranteId: z.number({
        error: (issue) =>
            issue.input === undefined
                ? "O restaurante é obrigatório"
                : "ID do restaurante inválido"
    })
})

export const atualizarClienteSchema = clienteSchema
    .partial()
    .refine((dados) => Object.keys(dados).length > 0, {
        message: "Informe pelo menos um campo para atualizar"
    })

export type ClienteType = z.infer<typeof clienteSchema>
export type AtualizarClienteType = z.infer<typeof atualizarClienteSchema>