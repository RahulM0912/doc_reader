'use client';


import Image from 'next/image';


export default function MessageItem({ message }: any) {
const isUser = message.role === 'user';


return (
  <div className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
    {!isUser && (
    <div className="w-10 h-10 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center text-sm font-medium">AI</div>
    )}


    <div className={`max-w-[80%] ${isUser ? 'text-right' : 'text-left'}`}>
      <div className={`inline-block p-3 rounded-2xl shadow ${isUser ? 'bg-blue-600 text-white' : 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100'}`}>
        {message.parts.map((part: any, i: number) => {
          if (part.type === 'text') {
            return <div key={i} className="whitespace-pre-wrap">{part.text}</div>;
          }


          if (part.type === 'file') {
            if (part.mediaType?.startsWith('image/')) {
              return (
                <div key={i} className="mt-2">
                  <Image
                    src={part.url}
                    alt={part.filename ?? 'image'}
                    width={600}
                    height={400}
                    className="rounded-md shadow-sm object-cover"
                    />
                </div>
              );
            }


            if (part.mediaType?.startsWith('application/pdf')) {
              return (
                <div key={i} className="mt-2">
                  <iframe src={part.url} width="100%" height={420} title={part.filename ?? 'pdf'} className="rounded-md border" />
                </div>
              );
            }
          }
          
          return null;
          })}
      </div>
      <div className="text-[11px] text-zinc-500 mt-1">{isUser ? 'You' : 'Assistant'}</div>
    </div>

    {isUser && <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white">U</div>}
  </div>
);
}