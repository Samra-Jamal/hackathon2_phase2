'use client';

import { useState } from 'react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PriorityBadge } from '@/components/tasks/priority-badge';
import { useTasks } from '@/hooks/use-tasks';
import { Task } from '@/types/task';
import { CheckCircle, Circle, MoreHorizontal } from 'lucide-react';
import { format } from 'date-fns';

interface TaskCardProps {
  task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
  const { updateTask, deleteTask } = useTasks();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleToggleComplete = async () => {
    await updateTask.mutateAsync({
      id: task.id,
      data: { 
        status: task.status === 'completed' ? 'todo' : 'completed',
        completed_at: task.status === 'completed' ? null : new Date().toISOString()
      }
    });
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteTask.mutateAsync(task.id);
    } finally {
      setIsDeleting(false);
    }
  };

  const isOverdue = task.due_date && new Date(task.due_date) < new Date() && task.status !== 'completed';

  return (
    <Card className={cn(isOverdue && 'border-red-200 dark:border-red-700')}>
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleToggleComplete}
            className="h-6 w-6 p-0"
            aria-label={task.status === 'completed' ? 'Mark as incomplete' : 'Mark as complete'}
          >
            {task.status === 'completed' ? (
              <CheckCircle className="h-4 w-4 text-green-500" />
            ) : (
              <Circle className="h-4 w-4 text-muted-foreground" />
            )}
          </Button>
          <div className="flex-1 min-w-0">
            <h3 className="font-medium truncate">{task.title}</h3>
            {task.description && (
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                {task.description}
              </p>
            )}
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex items-center justify-between p-4 pt-0 border-t">
        <div className="flex items-center gap-2">
          <PriorityBadge priority={task.priority} />
          {task.due_date && (
            <Badge variant="outline" className={isOverdue ? 'text-red-600 dark:text-red-400' : ''}>
              {format(new Date(task.due_date), 'MMM dd')}
              {isOverdue && ' (Overdue)'}
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleDelete}
            disabled={isDeleting}
            className="h-8 w-8 p-0"
            aria-label="Delete task"
          >
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}