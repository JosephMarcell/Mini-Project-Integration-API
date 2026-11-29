import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { getUserById } from '../services/userApi.js'

export function UserDetailPage() {
  const { id } = useParams()
  const { token } = useAuth()
  const [state, setState] = useState({
    loadedId: null,
    user: null,
    error: null,
  })

  useEffect(() => {
    let cancelled = false

    getUserById(id, token)
      .then((data) => {
        if (!cancelled) {
          setState({ loadedId: id, user: data, error: null })
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setState({ loadedId: id, user: null, error: err.message })
        }
      })

    return () => {
      cancelled = true
    }
  }, [id, token])

  const loading = state.loadedId !== id
  const { user, error } = state

  return (
    <main className="max-w-[960px] mx-auto px-8 md:px-0 py-8">
      <Link
        to="/users"
        className="inline-block text-sm underline text-gray-600 hover:text-black mb-6"
      >
        Back
      </Link>

      {loading && <p className="text-sm text-gray-500">Loading...</p>}
      {!loading && error && <p className="text-sm text-red-600">{error}</p>}

      {!loading && !error && user && (
        <div className="max-w-lg bg-white border border-gray-200 rounded-lg p-8 mb-12">
          <h1 className="text-2xl font-bold capitalize mb-6">
            {user.name?.firstname} {user.name?.lastname}
          </h1>

          <dl className="space-y-3 text-sm">
            <div>
              <dt className="text-gray-500">ID</dt>
              <dd className="font-medium text-gray-900">{user.id}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Nama</dt>
              <dd className="font-medium text-gray-900 capitalize">
                {user.name?.firstname} {user.name?.lastname}
              </dd>
            </div>
            <div>
              <dt className="text-gray-500">Email</dt>
              <dd className="font-medium text-gray-900">{user.email}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Username</dt>
              <dd className="font-medium text-gray-900">{user.username}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Password</dt>
              <dd className="font-medium text-gray-900">{user.password}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Phone</dt>
              <dd className="font-medium text-gray-900">{user.phone}</dd>
            </div>
            <div>
              <dt className="text-gray-500">City</dt>
              <dd className="font-medium text-gray-900 capitalize">
                {user.address?.city}
              </dd>
            </div>
            <div>
              <dt className="text-gray-500">Street</dt>
              <dd className="font-medium text-gray-900 capitalize">
                {user.address?.street}
              </dd>
            </div>
            <div>
              <dt className="text-gray-500">Number</dt>
              <dd className="font-medium text-gray-900">{user.address?.number}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Zipcode</dt>
              <dd className="font-medium text-gray-900">{user.address?.zipcode}</dd>
            </div>
          </dl>
        </div>
      )}
    </main>
  )
}

export default UserDetailPage
