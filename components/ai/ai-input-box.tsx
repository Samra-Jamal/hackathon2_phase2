'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send } from 'lucide-react';

interface AIInputBoxProps {
  onSend: (command: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

export function AIInputBox({ onSend, placeholder = 'Ask AI to create or manage tasks...', disabled }: AIInputBoxProps) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSend(input.trim());
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className="flex-1"
      />
      <Button type="submit" disabled={!input.trim() || disabled}>
        <Send className="h-4 w-4" />
      </Button>
    </form>
  );
}