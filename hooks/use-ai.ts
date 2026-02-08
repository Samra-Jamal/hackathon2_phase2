import { useMutation } from '@tanstack/react-query';
import { runAgent as runAgentApi } from '@/services/ai-api';

export function useAI() {
  const runAgentMutation = useMutation({
    mutationFn: runAgentApi,
  });

  return {
    runAgent: runAgentMutation.mutateAsync,
    isRunning: runAgentMutation.isPending,
  };
}