import { criarUsuario, buscarUsuarios, buscarUsuarioId, atualizarUsuario, deletarUsuario } from "./usuario.service.js";
import { type Response, type Request } from 'express'
import { Prisma } from '../../../generated/prisma/client.js'


export async function criarUsuarioController(req: Request, res: Response){
    try {
        const usuario = await criarUsuario(req.body)
        return res.status(201).json({
            message: "Usuário criado com sucesso!",
            data: usuario
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: "Erro interno do servidor"
        })
    }
}


export async function buscarUsuariosController(req: Request, res: Response){
    try {
        const usuarios = await buscarUsuarios()
        return res.status(200).json(usuarios)
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: "Erro interno do servidor"
        })
    }
}

export async function buscarUsuarioIdController(req: Request, res: Response){
    try {
        const usuarioId = Number(req.params.id)
        const usuario = await buscarUsuarioId(usuarioId)
        
        return res.status(200).json(usuario)
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: "Erro interno do servidor"
        })
    }
}


export async function atualizarUsuarioController(req: Request, res: Response){
    try {
        const usuarioId = Number(req.params.id)
        const data = req.body
        const usuario = await atualizarUsuario(usuarioId, data)

        return res.status(200).json(usuario)
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            message: "Erro interno do servidor"
        })
    }
}

export async function deletarUsuarioController(req: Request, res: Response){
    try {
        const usuarioId = Number(req.params.id)
        const usuario = await deletarUsuario(usuarioId)

        return res.status(200).json({
            message: `Usuário de id: ${usuarioId} deletado com sucesso!`,
            data: usuario
        })
    } catch (error) {
         return res.status(500).json({
            message: "Erro interno do servidor"
        })
    }
}