'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AIInputBox } from '@/components/ai/ai-input-box';
import { AIResponsePanel } from '@/components/ai/ai-response-panel';
import { useAI } from '@/hooks/use-ai';
import { useTasks } from '@/hooks/use-tasks';

export default function AIPage() {
  const { runAgent } = useAI();
  const { refetch } = useTasks();
  const [responses, setResponses] = useState<any[]>([]);

  const handleSendCommand = async (command: string) => {
    try {
      // Add temporary response while processing
      const tempId = `temp-${Date.now()}`;
      setResponses(prev => [
        {
          id: tempId,
          command,
          result: 'Processing...',
          status: 'processing',
          timestamp: new Date().toISOString()
        },
        ...prev
      ]);

      // Call the AI agent
      const result = await runAgent({
        agent_name: 'task_processing_agent',
        params: {
          action: 'natural_language',
          command
        }
      });

      // Update the response with the actual result
      setResponses(prev => prev.map(r => 
        r.id === tempId 
          ? { 
              ...r, 
              result: result.data.result || 'Command processed successfully', 
              status: 'success' 
            } 
          : r
      ));

      // Refetch tasks to reflect any changes
      refetch();
    } catch (error) {
      setResponses(prev => prev.map(r => 
        r.id.startsWith('temp-') 
          ? { ...r, result: 'Error processing command', status: 'error' } 
          : r
      ));
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">AI Assistant</h1>
        <p className="text-muted-foreground">
          Use natural language to manage your tasks
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Chat with AI</CardTitle>
        </CardHeader>
        <CardContent>
          <AIInputBox onSend={handleSendCommand} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Command History</CardTitle>
        </CardHeader>
        <CardContent>
          <AIResponsePanel responses={responses} />
        </CardContent>
      </Card>
    </div>
  );
}