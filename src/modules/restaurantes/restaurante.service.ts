import { Prisma } from '../../../generated/prisma/client.js'
import { prisma } from '../../config/prisma.js'


export async function buscarRestaurantes(){
    return prisma.restaurante.findMany()
}

export async function buscarRestauranteId(id: number){
    return prisma.restaurante.findUnique({
        where: {
            id: id
        }
    })
}

export async function criarRestaurante(nome: string, slug: string, usuarioId: number){
    return prisma.restaurante.create({
        data: {
            nome,
            slug,
            membros: {
                create: {
                    usuarioId,
                    role: "PROPRIETARIO"
                }
            }
        },
        include: {
            membros: true
        }
    })
}

export async function atualizarRestaurante(id: number, {nome, slug, ativo}: Prisma.RestauranteUpdateInput){
    return prisma.restaurante.update({
        where: {
            id: id
        },
        data: {
            nome,
            slug,
            ativo
        }
    })
}

export async function deletarRestaurante(id: number){
    return prisma.restaurante.delete({
        where: {
            id: id
        }
    })
}