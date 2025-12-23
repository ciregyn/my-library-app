import { useState } from 'react'

export default function PixPage() {
  const [buyerName, setBuyerName] = useState('')
  const [amount, setAmount] = useState('')
  const [document, setDocument] = useState('')
  const [description, setDescription] = useState('')
  const [response, setResponse] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setResponse(null)

    try {
      const res = await fetch('/api/payments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          buyerName,
          amount: parseFloat(amount),
          document,
          description
        })
      })

      const data = await res.json()
      if (!res.ok) {
        setError(data.error || data.message || 'Erro ao criar transação')
      } else {
        setResponse(data)
      }
    } catch {
      setError('Erro de rede')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: 600, margin: '40px auto' }}>
      <h1>Gerar Transação PIX</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nome do comprador"
          value={buyerName}
          onChange={e => setBuyerName(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Valor (R$)"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Documento (CPF fictício)"
          value={document}
          onChange={e => setDocument(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Descrição"
          value={description}
          onChange={e => setDescription(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Gerando...' : 'Criar PIX'}
        </button>
      </form>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {response && (
        <div style={{ marginTop: 20 }}>
          <h2>Transação criada!</h2>
          <p><strong>ID:</strong> {response.transactionId}</p>
          <p><strong>Status:</strong> {response.status}</p>
          <p><strong>PIX Code:</strong> {response.pixCode}</p>
          <p><strong>Link de pagamento:</strong> {response.paymentUrl}</p>
          {response.qrCode && (
            <img src={`data:image/png;base64,${response.qrCode}`} alt="QR Code PIX" />
          )}
        </div>
      )}
    </div>
  )
}
