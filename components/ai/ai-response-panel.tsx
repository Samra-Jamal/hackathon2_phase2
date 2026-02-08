import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bot, CheckCircle, XCircle } from 'lucide-react';
import { format } from 'date-fns';

interface AIResponse {
  id: string;
  command: string;
  result: string;
  status: 'success' | 'error' | 'processing';
  timestamp: string;
}

interface AIResponsePanelProps {
  responses: AIResponse[];
}

export function AIResponsePanel({ responses }: AIResponsePanelProps) {
  if (responses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center">
        <div className="rounded-full bg-primary/10 p-3">
          <Bot className="h-6 w-6 text-primary" />
        </div>
        <h3 className="mt-4 font-medium">No AI commands yet</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Send a command to see AI responses here
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {responses.map((response) => (
        <Card key={response.id} className="overflow-hidden">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <Bot className="h-4 w-4 text-primary" />
                <span>AI Command</span>
              </CardTitle>
              <Badge variant="outline" className="text-xs">
                {format(new Date(response.timestamp), 'HH:mm:ss')}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="mb-2">
              <p className="text-sm text-muted-foreground">Command:</p>
              <p className="text-sm">{response.command}</p>
            </div>
            <div className="flex items-start gap-2">
              {response.status === 'success' ? (
                <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
              ) : response.status === 'error' ? (
                <XCircle className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
              ) : (
                <div className="h-4 w-4 rounded-full bg-blue-500 animate-pulse mt-0.5 flex-shrink-0" />
              )}
              <p className="text-sm">{response.result}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}