import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken'

export function autenticar(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            message: "Token não informado"
        })
    }

    const [tipo, token] = authHeader.split(" ");

    if(tipo !== "Bearer" || !token){
        return res.status(401).json({
            message: "Formato de token inválido"
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET!)

        if(typeof decoded === "string" || typeof decoded.id !== "number"){
            return res.status(401).json({
                message: "Token inválido"
            })
        }

        req.usuario = {
            id: decoded.id
        }

        return next()

    } catch (error) {
        return res.status(401).json({
      message: "Token inválido ou expirado"
    });
    }
}