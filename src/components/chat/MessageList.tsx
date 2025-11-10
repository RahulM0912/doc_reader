'use client';

import MessageItem from './MessageItem';


type Part = { type: string; text?: string; url?: string; filename?: string; mediaType?: string };


type Message = {
  id: string;
  role: 'user' | 'assistant' | string;
  parts: Part[];
  createdAt?: string | number;
};


export default function MessageList({ messages }: { messages: Message[] }) {
  return (
    <div className="flex flex-col gap-3">
      {messages.map((msg) => (
        <MessageItem key={msg.id} message={msg} />
      ))}
    </div>
  );
}