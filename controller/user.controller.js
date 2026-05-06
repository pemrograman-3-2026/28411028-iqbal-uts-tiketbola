import { prisma } from "../lib/prisma.js"

export const registerUser = async (req, res) => {
    const data = await prisma.users.create({
        data: req.body
    })

    res.json(data)
}

export const loginUser = async (req, res) => {
    const { email, password } = req.body

    const user = await prisma.users.findFirst({
        where: {
            email: email,
            password: password
        }
    })

    if (!user) {
        return res.json({ message: "Login gagal" })
    }

    res.json({ message: "Login berhasil", user })
}

export const getUser = async (req, res) => {
    const data = await prisma.users.findMany()

    res.json(data)
}

export const updateUser = async (req, res) => {
    const data = await prisma.users.update({
        where: { id: Number(req.params.id) },
        data: req.body
    })

    res.json(data)
}

export const deleteUser = async (req, res) => {
    await prisma.users.delete({
        where: { id: Number(req.params.id) }
    })

    res.json({ message: "Deleted" })
}