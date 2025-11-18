'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function Header() {
  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto flex items-center justify-between px-4 py-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="text-2xl font-bold text-primary">👥</div>
          <h1 className="text-2xl font-bold text-foreground">User Manager</h1>
        </Link>
        <Link href="/">
          <Button>All Users</Button>
        </Link>
      </div>
    </header>
  )
}
