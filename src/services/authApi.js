const BASE_URL = 'https://fakestoreapi.com'

export async function registerUser({ username, email, password }) {
  const res = await fetch(`${BASE_URL}/users`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      username,
      email,
      password,
    }),
  })

  if (!res.ok) {
    const message = await res.text()
    throw new Error(message || 'Registrasi gagal')
  }

  return res.json()
}

export async function loginUser({ username, password }) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      username,
      password,
    }),
  })

  if (!res.ok) {
    const message = await res.text()
    throw new Error(message || 'Username atau password salah')
  }

  return res.json()
}
