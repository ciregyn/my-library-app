import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { authHeader, getToken, clearToken } from '../lib/auth'

export default function BooksPage() {
  const router = useRouter()
  const [books, setBooks] = useState([])
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!getToken()) {
      router.push('/login')
      return
    }
    fetchBooks()
  }, [])

  async function fetchBooks() {
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/books', { headers: { ...authHeader() } })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Não autorizado. Faça login.')
        return
      }
      setBooks(data)
    } catch {
      setError('Erro de rede')
    } finally {
      setLoading(false)
    }
  }

  async function createBook(e) {
    e.preventDefault()
    setError('')
    if (!title || !author) {
      setError('Preencha título e autor')
      return
    }
    try {
      const res = await fetch('/api/books', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authHeader() },
        body: JSON.stringify({ title, author })
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Falha ao criar livro')
        return
      }
      setTitle('')
      setAuthor('')
      setBooks(prev => [data, ...prev])
    } catch {
      setError('Erro de rede')
    }
  }

  function startEdit(book) {
    setEditingId(book.id)
    setTitle(book.title)
    setAuthor(book.author)
  }

  async function updateBook(e) {
    e.preventDefault()
    setError('')
    if (!editingId) return
    try {
      const res = await fetch(`/api/books/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', ...authHeader() },
        body: JSON.stringify({ title, author })
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Falha ao atualizar')
        return
      }
      setBooks(prev => prev.map(b => (b.id === editingId ? data : b)))
      setEditingId(null)
      setTitle('')
      setAuthor('')
    } catch {
      setError('Erro de rede')
    }
  }

  async function deleteBook(id) {
    if (!confirm('Tem certeza que deseja deletar?')) return
    try {
      const res = await fetch(`/api/books/${id}`, {
        method: 'DELETE',
        headers: { ...authHeader() }
      })
      if (res.ok) {
        setBooks(prev => prev.filter(b => b.id !== id))
      } else {
        const data = await res.json()
        setError(data.error || 'Falha ao deletar')
      }
    } catch {
      setError('Erro de rede')
    }
  }

  function logout() {
    clearToken()
    router.push('/login')
  }

  return (
    <div style={{ maxWidth: 700, margin: '40px auto' }}>
      <h1>Meus Livros</h1>
      <button onClick={logout}>Sair</button>

      <h2>{editingId ? 'Editar livro' : 'Criar novo livro'}</h2>
      <form onSubmit={editingId ? updateBook : createBook}>
        <input
          placeholder="Título"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <input
          placeholder="Autor"
          value={author}
          onChange={e => setAuthor(e.target.value)}
        />
        <button type="submit">{editingId ? 'Salvar' : 'Adicionar'}</button>
        {editingId && (
          <button type="button" onClick={() => { setEditingId(null); setTitle(''); setAuthor('') }}>
            Cancelar edição
          </button>
        )}
      </form>

      {loading && <p>Carregando...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {books.map(book => (
          <li key={book.id} style={{ margin: '12px 0', padding: '8px 0', borderBottom: '1px solid #eee' }}>
            <strong>{book.title}</strong> — {book.author}
            <div style={{ marginTop: 6 }}>
              <button onClick={() => startEdit(book)}>Editar</button>
              <button onClick={() => deleteBook(book.id)} style={{ marginLeft: 8 }}>Deletar</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
