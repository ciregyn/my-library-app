

// Salva o token JWT no localStorage
export function saveToken(token: string) {
  localStorage.setItem('token', token)
}

// Recupera o token JWT do localStorage
export function getToken(): string | null {
  return typeof window !== 'undefined' ? localStorage.getItem('token') : null
}

// Remove o token JWT do localStorage (logout)
export function clearToken() {
  localStorage.removeItem('token')
}

// Retorna o cabeçalho Authorization pronto para usar em fetch
export function authHeader() {
  const token = getToken()
  return token ? { Authorization: `Bearer ${token}` } : {}
}
