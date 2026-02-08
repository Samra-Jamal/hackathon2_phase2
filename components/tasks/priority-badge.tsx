import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface PriorityBadgeProps {
  priority: 'low' | 'medium' | 'high';
}

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const priorityConfig = {
    low: {
      label: 'Low',
      className: 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900 dark:text-green-100',
    },
    medium: {
      label: 'Medium',
      className: 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900 dark:text-yellow-100',
    },
    high: {
      label: 'High',
      className: 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900 dark:text-red-100',
    },
  };

  const config = priorityConfig[priority];

  return (
    <Badge variant="secondary" className={cn(config.className)}>
      {config.label}
    </Badge>
  );
}