import { Prisma } from '../../../generated/prisma/client.js'
import { prisma } from '../../config/prisma.js'
import bcrypt from 'bcryptjs'


export async function criarUsuario({nome, email, senha}: Prisma.UsuarioCreateInput){
    const senhaCriptografada = await bcrypt.hash(senha, 10);
    return await prisma.usuario.create({
        data: {
            nome,
            email, 
            senha: senhaCriptografada
        }
    })
}

export async function buscarUsuarios(){
    return await prisma.usuario.findMany({
        select: {
            id: true,
            nome: true,
            createdAt: true,
            updatedAt: true
        }
    }
    )
}

export async function buscarUsuarioId(id: number){
    return await prisma.usuario.findUnique({
        where: {
            id: id
        },
        select: {
            id: true,
            nome: true,
            createdAt: true,
            updatedAt: true
        }
    })
}

export async function atualizarUsuario(id: number, {nome, email, senha}: Prisma.UsuarioUpdateInput ){
    return await prisma.usuario.update({
        where: {
            id: id
        },
        data: {
            nome,
            email,
            senha
        }
    })
}


export async function deletarUsuario(id: number){
    return await prisma.usuario.delete({
        where: {
            id: id
        }
    })
}