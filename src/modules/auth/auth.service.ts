import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"
import { prisma } from '../../config/prisma.js'

export async function login(email: string, senha: string) {
    //buscando usuario por email
    const usuario = await prisma.usuario.findUnique({
        where: { email }
    });

    if (!usuario) {
        throw new Error("Credenciais inválidas");
    }

    //compara a senha informada com o hash armazenado
    const senhaValida = await bcrypt.compare(senha, usuario.senha);

    if (!senhaValida) {
        throw new Error("Credenciais inválidas")
    }

    //se as credenciais estiverem corretas é gerado um token JWT
    const token = jwt.sign(
        { id: usuario.id },
        process.env.JWT_SECRET!,
        { expiresIn: "1d" }
    );

    //retorna o token e os dados do usuário
    return {
        usuario: {
            id: usuario.id,
            nome: usuario.nome,
            email: usuario.email
        },
        token
    }

}