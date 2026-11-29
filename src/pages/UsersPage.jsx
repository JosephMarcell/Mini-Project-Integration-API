import { useEffect, useState } from 'react'
import ItemCard from '../components/ItemCard.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { getUsers } from '../services/userApi.js'

export function UsersPage() {
  const { token } = useAuth()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    getUsers(token)
      .then((data) => {
        if (cancelled) return
        setUsers(data)
        setError(null)
      })
      .catch((err) => {
        if (!cancelled) setError(err.message)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [token])

  return (
    <main className="max-w-[960px] mx-auto px-8 md:px-0 py-8">
      <h1 className="text-2xl font-bold mb-6">Users</h1>

      {loading && <p className="text-sm text-gray-500">Loading...</p>}
      {!loading && error && <p className="text-sm text-red-600">{error}</p>}

      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mb-12">
          {users.map((user) => {
            const fullName = `${user.name?.firstname ?? ''} ${user.name?.lastname ?? ''}`.trim()
            return (
              <ItemCard
                key={user.id}
                title={fullName}
                to={`/users/${user.id}`}
                className="bg-white border border-gray-200 rounded-lg p-5 hover:border-brand transition-colors text-left capitalize"
              />
            )
          })}
        </div>
      )}
    </main>
  )
}

export default UsersPage
