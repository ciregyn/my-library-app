import prisma from '../../../lib/prisma'
import jwt from 'jsonwebtoken'

function getUserId(req) {
  const auth = req.headers.authorization
  if (!auth) return null
  try {
    const token = auth.split(' ')[1]
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    return decoded.userId
  } catch {
    return null
  }
}

export default async function handler(req, res) {
  const userId = getUserId(req)
  if (!userId) return res.status(401).json({ error: 'Não autorizado' })

  if (req.method === 'GET') {
    const books = await prisma.book.findMany({ where: { userId } })
    return res.json(books)
  }

  if (req.method === 'POST') {
    const { title, author } = req.body
    const book = await prisma.book.create({
      data: { title, author, userId }
    })
    return res.json(book)
  }

  res.status(405).end()
}
