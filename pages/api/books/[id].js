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

  const { id } = req.query

  if (req.method === 'PUT') {
    const { title, author } = req.body
    const book = await prisma.book.update({
      where: { id: Number(id) },
      data: { title, author }
    })
    return res.json(book)
  }

  if (req.method === 'DELETE') {
    await prisma.book.delete({ where: { id: Number(id) } })
    return res.json({ message: 'Livro deletado com sucesso' })
  }

  res.status(405).end()
}
