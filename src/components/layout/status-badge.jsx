import { Badge } from '@/components/ui/badge'
import { cn, getStatusTone } from '@/lib/utils'

export function StatusBadge({ status, className }) {
  return (
    <Badge className={cn('border font-semibold capitalize tracking-wide', getStatusTone(status), className)}>
      {status || 'unknown'}
    </Badge>
  )
}
