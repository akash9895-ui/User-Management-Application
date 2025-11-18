'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { UserForm } from './user-form'
import { UserTable } from './user-table'
import { SkeletonLoader } from './skeleton-loader'
import { AlertCircle } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'

interface User {
  id: number
  name: string
  email: string
  phone: string
  username: string
  website?: string
}

export function UserList() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [showForm, setShowForm] = useState<boolean>(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)

  const fetchUsers = async (): Promise<void> => {
    try {
      setLoading(true)
      setError(null)
      const response = await fetch('https://jsonplaceholder.typicode.com/users')
      if (!response.ok) {
        throw new Error('Failed to fetch users')
      }
      const data: User[] = await response.json()
      setUsers(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while fetching users')
      console.error('Error fetching users:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const handleCreateUser = async (formData: Partial<User>): Promise<void> => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users', {
        method: 'POST',
        body: JSON.stringify(formData),
        headers: {
          'Content-Type': 'application/json',
        },
      })
      if (!response.ok) {
        throw new Error('Failed to create user')
      }
      const newUser: User = await response.json()
      const userWithId = { ...newUser, id: Math.max(...users.map(u => u.id)) + 1 }
      setUsers([...users, userWithId])
      setShowForm(false)
      alert('User created successfully!')
    } catch (err) {
      alert(`Error creating user: ${err instanceof Error ? err.message : 'Unknown error'}`)
    }
  }

  const handleUpdateUser = async (user: User): Promise<void> => {
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${user.id}`,
        {
          method: 'PUT',
          body: JSON.stringify(user),
          headers: {
            'Content-Type': 'application/json',
          },
        }
      )
      if (!response.ok) {
        throw new Error('Failed to update user')
      }
      setUsers(users.map(u => (u.id === user.id ? user : u)))
      setEditingUser(null)
      setShowForm(false)
      alert('User updated successfully!')
    } catch (err) {
      alert(`Error updating user: ${err instanceof Error ? err.message : 'Unknown error'}`)
    }
  }

  const handleDeleteUser = async (id: number): Promise<void> => {
    if (!confirm('Are you sure you want to delete this user?')) return

    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`,
        {
          method: 'DELETE',
        }
      )
      if (!response.ok) {
        throw new Error('Failed to delete user')
      }
      setUsers(users.filter(u => u.id !== id))
      alert('User deleted successfully!')
    } catch (err) {
      alert(`Error deleting user: ${err instanceof Error ? err.message : 'Unknown error'}`)
    }
  }

  const handleEditUser = (user: User): void => {
    setEditingUser(user)
    setShowForm(true)
  }

  const handleCloseForm = (): void => {
    setShowForm(false)
    setEditingUser(null)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {error && (
        <Alert variant="destructive" className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground">Users</h2>
          <p className="text-muted-foreground">Manage your user database</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)} size="lg">
          {showForm ? 'Cancel' : '+ Add New User'}
        </Button>
      </div>

      {showForm && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>{editingUser ? 'Edit User' : 'Create New User'}</CardTitle>
            <CardDescription>
              {editingUser
                ? 'Update the user information below'
                : 'Fill in the details to add a new user'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <UserForm
              user={editingUser}
              onSubmit={editingUser ? handleUpdateUser : handleCreateUser}
              onCancel={handleCloseForm}
            />
          </CardContent>
        </Card>
      )}

      {loading ? (
        <Card>
          <CardContent className="py-8">
            <SkeletonLoader count={5} variant="table" />
          </CardContent>
        </Card>
      ) : users.length === 0 ? (
        <Card>
          <CardContent className="py-8">
            <div className="text-center text-muted-foreground">No users found.</div>
          </CardContent>
        </Card>
      ) : (
        <UserTable
          users={users}
          onEdit={handleEditUser}
          onDelete={handleDeleteUser}
        />
      )}
    </div>
  )
}
