const BASE_URL = 'https://fakestoreapi.com'

export async function getUsers(token) {
  if (!token) {
    throw new Error('Unauthorized: silakan login terlebih dahulu')
  }

  const res = await fetch(`${BASE_URL}/users`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  if (res.status === 401) {
    throw new Error('Token tidak valid atau sesi berakhir')
  }
  if (!res.ok) {
    throw new Error('Gagal mengambil daftar user')
  }

  return res.json()
}

export async function getUserById(id, token) {
  if (!token) {
    throw new Error('Unauthorized: silakan login terlebih dahulu')
  }

  const res = await fetch(`${BASE_URL}/users/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  if (res.status === 401) {
    throw new Error('Token tidak valid atau sesi berakhir')
  }
  if (!res.ok) {
    throw new Error('Gagal mengambil detail user')
  }

  return res.json()
}
