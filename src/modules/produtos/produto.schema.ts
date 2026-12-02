import { z } from 'zod'

export const produtoSchema = z.object({
    nome: z.string().min(3, 'Nome deve ter pelo menos 3 caracteres'),
    descricao: z.string().max(500, 'A descrição só pode ter no maximo 500 caracteres').optional(),
    preco: z.number({
        error: (issue) => issue.input == undefined
            ? "O preço é obrigatório"
            : "O preço deve ser um número"
    })
        .positive("O preço do produto deve ser maior que zero")
        .max(99999999.99, "O preço excede o limite permitido")
        .refine((val) => Number.isInteger(Math.round(val * 100)), {
            error: "O preço deve ter no máximo 2 casas decimais"
        }),
    disponivel: z.boolean().default(true),
    restauranteId: z.number({
        error: (issue) =>
            issue.input === undefined
                ? "O restaurante é obrigatório"
                : "ID do restaurante inválido"
    })
        .int("ID do restaurante deve ser inteiro")
        .positive("Restaurante inválido"),
    categoriaId: z.number({
        error: (issue) =>
            issue.input === undefined
                ? "A categoria é obrigatória"
                : "ID da categoria inválido"
    })
        .int("ID da categoria deve ser inteiro")
        .positive("Selecione uma categoria válida")
})

export const atualizarProdutoSchema = produtoSchema.partial()
    .refine((dados) => Object.keys(dados).length > 0, {
        message: "Informe pelo menos um campo para atualizar"
    })

export type ProdutoType = z.infer<typeof produtoSchema>;
export type AtualizarProdutoType = z.infer<typeof atualizarProdutoSchema>