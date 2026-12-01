import { Request, Response, NextFunction} from 'express'
import { z } from 'zod'

export function validate(schema: z.ZodType){
    return function(req: Request, res: Response, next: NextFunction){
        const resultado = schema.safeParse(req.body)
        if(!resultado.success){
            return res.status(400).json({
                message: 'Dados inválidos',
                errors: resultado.error.issues.map((erro)=> ({
                    campo: erro.path.join('.'),
                    mensagem: erro.message
                }))
            })
        }
        req.body = resultado.data;

        next();
    }
}