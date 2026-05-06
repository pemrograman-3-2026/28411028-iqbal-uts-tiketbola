import { prisma } from "../lib/prisma.js"

export const createPemesanan = async (req, res) => {
    const data = await prisma.tickets.create({
        data: req.body
    })

    res.json(data)
}

export const getPemesanan = async (req, res) => {
    const data = await prisma.tickets.findMany({
        include: { users: true, matches: true }
    })

    res.json(data)
}

export const updatePemesanan = async (req, res) => {
    const data = await prisma.tickets.update({
        where: { id: Number(req.params.id) },
        data: req.body
    })

    res.json(data)
}

export const deletePemesanan = async (req, res) => {
    await prisma.tickets.delete({
        where: { id: Number(req.params.id) }
    })

    res.json({ message: "Deleted" })
}