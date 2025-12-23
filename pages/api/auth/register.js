import prisma from '../../../lib/prisma'
import bcrypt from 'bcryptjs'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()

  const { email, password } = req.body

  try {
    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await prisma.user.create({
      data: { email, password: hashedPassword }
    })

    res.status(201).json({ message: 'Usuário criado com sucesso', user })
  } catch (error) {
    res.status(400).json({ error: 'Erro ao criar usuário. Talvez já exista.' })
  }
}
