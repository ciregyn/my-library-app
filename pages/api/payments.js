export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método não permitido' })

  const apiKey = 'sk_like_vieVlMQyM4gu6loFeQ6rI8T2ofFXMPdL5AleiuFgajaNWbJv'
  const encodedKey = Buffer.from(apiKey).toString('base64')

  try {
    const response = await fetch('https://apiv2.payevo.com.br/functions/v1/transactions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${encodedKey}`
      },
      body: JSON.stringify({
        amount: req.body.amount,
        description: req.body.description,
        paymentMethod: 'pix',
        buyerName: req.body.buyerName,
        document: req.body.document
      })
    })

    const data = await response.json()
    res.status(response.status).json(data)
  } catch (err) {
    res.status(500).json({ error: 'Erro interno ao criar transação' })
  }
}
