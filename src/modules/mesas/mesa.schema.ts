import { z } from 'zod'

export const mesaSchema = z.object({
    numero: z.number({
        error: (issue) =>
            issue.input === undefined
                ? "O número da mesa é obrigatório"
                : "O número da mesa deve ser um número"
    })
        .int("O número da mesa deve ser um número inteiro")
        .positive("O número da mesa deve ser maior que zero"),
    capacidade: z.number()
        .positive("A capacidade deve ser de pelo menos 1 lugar").default(4),
    status: z.enum(['DISPONIVEL', 'OCUPADA', 'INATIVA'], {
        error: "Status da mesa inválido"
    }).default("DISPONIVEL"),
    ativa: z.boolean().default(true),
    restauranteId: z.number({
        error: (issue) =>
            issue.input === undefined
                ? "O restaurante é obrigatório"
                : "ID do restaurante inválido"
    })
        .int("ID do restaurante deve ser inteiro")
        .positive("Restaurante inválido")
})


export const atualizarMesaSchema = mesaSchema.partial().refine((dados) => Object.keys(dados).length > 0, {
        message: "Informe pelo menos um campo para atualizar"
    })

export type MesaType = z.infer<typeof mesaSchema>
export type AtualizarMesaType = z.infer<typeof atualizarMesaSchema>