'use client';


import { useEffect, useRef } from 'react';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from "ai";
import ChatInput from './ChatInput';
import MessageList from './MessageList';


export default function ChatPage() {
const { messages, sendMessage, status, error, stop } = useChat({
    transport: new DefaultChatTransport({
      api: "/api/chat",
    }),
  });

const scrollRef = useRef<HTMLDivElement | null>(null);


useEffect(() => {
  if (scrollRef.current) {
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }
}, [messages]);


return (
<div className="min-h-screen bg-gray-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
  <main className="max-w-3xl mx-auto h-screen flex flex-col">
    <header className="flex items-center gap-3 p-4 border-b border-zinc-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md">
    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold">AI</div>
    <div>
      <h1 className="text-lg font-semibold">Chat with LLM</h1>
      <p className="text-sm text-zinc-500 dark:text-zinc-400">Multimodal chat — send images & PDFs</p>
    </div>
    </header>


    <section ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
    <MessageList messages={messages} />
    </section>


    <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/60">
      <ChatInput
        status={status}
        error={error}
        onSend={(payload: any) => sendMessage(payload)}
        onStop={() => stop?.()}
      />
    </div>
  </main>
</div>
);
}