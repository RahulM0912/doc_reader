'use client';


import { useRef, useState } from 'react';


export default function ChatInput({ status, onSend, onStop, error }: any) {
  const [input, setInput] = useState('');
  const [files, setFiles] = useState<FileList | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);


  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() && (!files || files.length === 0)) return;

    const payload: any = { text: input.trim() };
    if (files && files.length > 0) payload.files = files;


    onSend(payload);
    setInput('');
    setFiles(null);
    if (fileRef.current) fileRef.current.value = '';
  };


  return (
    <form onSubmit={submit} className="flex flex-col gap-2">
      {error && <div className="text-sm text-red-600">{error.message}</div>}


      <div className="flex items-center gap-2">
        <label htmlFor="file-upload" className="text-sm text-zinc-600 hover:text-zinc-800 cursor-pointer">
          Attach
        </label>
        <input
          id="file-upload"
          ref={fileRef}
          type="file"
          className="hidden"
          onChange={(e) => setFiles(e.target.files)}
          multiple
        />


        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything — you can attach images or PDFs"
          className="flex-1 p-3 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80"
        />


        {status === 'streaming' || status === 'submitted' ? (
          <button type="button" onClick={onStop} className="px-4 py-2 rounded bg-red-500 text-white">
          Stop
          </button>
          ) : (
          <button type="submit" disabled={status !== 'ready'} className="px-4 py-2 rounded bg-blue-600 text-white disabled:opacity-60">
            Send
          </button>
        )}
      </div>


      {files && files.length > 0 && (
        <div className="text-sm text-zinc-600">{files.length} file{files.length > 1 ? 's' : ''} selected</div>
      )}
    </form>
  );
}