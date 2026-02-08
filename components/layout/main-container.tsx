import { cn } from '@/lib/utils';

interface MainContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function MainContainer({ children, className }: MainContainerProps) {
  return (
    <main
      className={cn(
        'flex flex-1 flex-col gap-4 overflow-y-auto p-4 lg:gap-6 lg:p-6',
        className
      )}
    >
      {children}
    </main>
  );
}