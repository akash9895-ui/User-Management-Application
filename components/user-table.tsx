'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Trash2, Edit2, Mail, Phone } from 'lucide-react'

interface User {
  id: number
  name: string
  email: string
  phone: string
  username: string
  website?: string
}

interface UserTableProps {
  users: User[]
  onEdit: (user: User) => void
  onDelete: (id: number) => void
}

export function UserTable({ users, onEdit, onDelete }: UserTableProps) {
  return (
    <div className="overflow-x-auto">
      <div className="hidden md:block">
        {/* Desktop Table View */}
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="px-4 py-3 text-left font-semibold text-foreground">Name</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground">Email</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground">Phone</th>
              <th className="px-4 py-3 text-left font-semibold text-foreground">Username</th>
              <th className="px-4 py-3 text-right font-semibold text-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr
                key={user.id}
                className="border-b border-border hover:bg-muted/50 transition-colors"
              >
                <td className="px-4 py-3 text-foreground">{user.name}</td>
                <td className="px-4 py-3">
                  <a
                    href={`mailto:${user.email}`}
                    className="text-primary hover:underline flex items-center gap-1"
                  >
                    <Mail className="h-4 w-4" />
                    {user.email}
                  </a>
                </td>
                <td className="px-4 py-3">
                  <a
                    href={`tel:${user.phone}`}
                    className="text-primary hover:underline flex items-center gap-1"
                  >
                    <Phone className="h-4 w-4" />
                    {user.phone}
                  </a>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{user.username}</td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onEdit(user)}
                      className="gap-1"
                    >
                      <Edit2 className="h-4 w-4" />
                      <span className="hidden sm:inline">Edit</span>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onDelete(user.id)}
                      className="gap-1 text-destructive hover:bg-destructive hover:text-destructive-foreground"
                    >
                      <Trash2 className="h-4 w-4" />
                      <span className="hidden sm:inline">Delete</span>
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-4">
        {users.map(user => (
          <Card key={user.id}>
            <CardContent className="pt-4">
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground text-lg">{user.name}</h3>
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium">Username:</span> {user.username}
                </p>
                <a
                  href={`mailto:${user.email}`}
                  className="text-sm text-primary hover:underline block"
                >
                  {user.email}
                </a>
                <a
                  href={`tel:${user.phone}`}
                  className="text-sm text-primary hover:underline block"
                >
                  {user.phone}
                </a>
                <div className="flex gap-2 pt-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onEdit(user)}
                    className="flex-1 gap-1"
                  >
                    <Edit2 className="h-4 w-4" />
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onDelete(user.id)}
                    className="flex-1 gap-1 text-destructive hover:bg-destructive hover:text-destructive-foreground"
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
