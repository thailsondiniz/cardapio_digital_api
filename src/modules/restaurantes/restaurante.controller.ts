import { buscarRestaurantes, atualizarRestaurante, criarRestaurante, buscarRestauranteId, deletarRestaurante } from "./restaurante.service.js";
import { type Response, type Request } from 'express'

export async function criarRestauranteController(req: Request, res: Response) {
    try {
        const {nome, slug} = req.body
        const usuarioId = req.usuario.id
        const restaurante = await criarRestaurante(nome, slug, usuarioId)
        return res.status(201).json({
            message: "Restaurante criado com sucesso!",
            data: restaurante
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: "Erro interno do servidor"
        })
    }
}

export async function buscarRestauranteController(req: Request, res: Response) {
    try {
        const restaurantes = await buscarRestaurantes()
        return res.status(200).json(restaurantes)
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: "Erro interno do servidor"
        })
    }
}
