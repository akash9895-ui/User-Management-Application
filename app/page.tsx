import { UserList } from '@/components/user-list'
import { Header } from '@/components/header'

export const metadata = {
  title: 'User Management | CRUD App',
  description: 'Manage users with create, read, update, and delete operations',
}

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <UserList />
    </main>
  )
}
