'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import { LogOut } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { logoutUser } from '@/lib/actions/auth'

export function LogoutButton({ className }) {
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  function handleLogout() {
    startTransition(async () => {
      const result = await logoutUser()

      if (result?.error) {
        toast.error(result.error._global?.[0] || 'Failed to logout')
        return
      }

      toast.success('Logged out')
      router.push('/login')
      router.refresh()
    })
  }

  return (
    <Button
      type="button"
      variant="ghost"
      className={className}
      disabled={isPending}
      onClick={handleLogout}
    >
      <LogOut className="size-4" />
      {isPending ? 'Signing out...' : 'Logout'}
    </Button>
  )
}
