import { Request, Response } from 'express'
import { login } from './auth.service.js'

export async function loginController(req: Request, res: Response) {
    try {
        const { email, senha } = req.body;

        if (!email || !senha) {
            return res.status(400).json({
                message: "E-mail e senha são obrigatórios"
            });
        }

        const resultado = await login(email, senha)

        return res.status(200).json({
            message: "Login realizado com sucesso!",
            data: resultado
        })
    } catch (error) {
        if (error instanceof Error && error.message === "Credenciais inválidas") {
            return res.status(401).json({
                message: "E-mail ou senha incorretos"
            })
        }

        console.error(error);

        return res.status(500).json({
            message: "Erro interno do servidor"
        })
    }
}