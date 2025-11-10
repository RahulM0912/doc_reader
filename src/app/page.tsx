'use client';

import Link from 'next/link';
import React from 'react';

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-50 font-sans">
      <header className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold shadow">
            AI
          </div>
          <div>
            <h1 className="text-lg font-semibold leading-tight">Doc Reader</h1>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Multimodal chat & tools</p>
          </div>
        </div>

        <nav className="flex items-center gap-4">
          <Link href="/chat" className="text-sm font-medium hover:underline">
            Chat
          </Link>
          <a
            href="#get-started"
            className="ml-2 inline-flex items-center gap-2 px-4 py-2 rounded-md bg-blue-600 text-white text-sm shadow hover:bg-blue-700 transition"
          >
            Get started
          </a>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-6">
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center py-12">
          <div className="space-y-6">
            <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
              Multimodal AI chat — text, images, and PDFs.
            </h2>
            <p className="text-zinc-600 dark:text-zinc-300 max-w-xl">
              Send files, ask questions about documents, preview PDFs with zoom, and build experiences with a neat,
              production-ready UI. Lightweight, accessible, and responsive.
            </p>

            <div className="flex items-center gap-3">
              <Link
                id="get-started"
                href="/chat"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-blue-600 text-white font-medium shadow hover:bg-blue-700 transition"
              >
                Launch chat
              </Link>

              <a
                href="#features"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-md border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
              >
                See features
              </a>
            </div>

            <div className="flex gap-6 mt-4 text-sm text-zinc-500 dark:text-zinc-400">
              <div>
                <div className="text-xs uppercase font-semibold">Realtime</div>
                <div>Streaming responses & file previews</div>
              </div>
              <div>
                <div className="text-xs uppercase font-semibold">Multimodal</div>
                <div>Images, PDFs, and text in one chat</div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <div className="w-full max-w-md p-6 rounded-2xl bg-white dark:bg-zinc-800 shadow-lg">
              <svg viewBox="0 0 600 360" className="w-full h-auto" aria-hidden>
                <defs>
                  <linearGradient id="g1" x1="0" x2="1">
                    <stop offset="0%" stopColor="#6366f1" />
                    <stop offset="100%" stopColor="#ec4899" />
                  </linearGradient>
                </defs>
                <rect x="0" y="0" rx="12" ry="12" width="600" height="360" fill="#0f172a" opacity="0.02" />
                <g transform="translate(30,30)">
                  <rect width="320" height="280" rx="10" fill="#fff" />
                  <rect x="10" y="10" width="300" height="36" rx="6" fill="url(#g1)" opacity="0.95" />
                  <rect x="10" y="60" width="280" height="12" rx="6" fill="#eef2ff" />
                  <rect x="10" y="84" width="220" height="12" rx="6" fill="#f1f5f9" />
                  <rect x="10" y="108" width="260" height="12" rx="6" fill="#f8fafc" />
                  <rect x="350" y="10" width="190" height="260" rx="8" fill="#f8fafc" />
                  <rect x="360" y="18" width="170" height="18" rx="4" fill="#e6eef6" />
                  <rect x="360" y="46" width="120" height="12" rx="3" fill="#dbeafe" />
                  <rect x="360" y="68" width="150" height="12" rx="3" fill="#e6eef6" />
                  <circle cx="420" cy="230" r="22" fill="#6366f1" />
                </g>
              </svg>
            </div>
          </div>
        </section>

        <section id="features" className="py-8">
          <h3 className="text-2xl font-semibold mb-6">Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <FeatureCard
              title="Multimodal"
              desc="Send images, PDFs, and text. The assistant can analyze files and answer questions."
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <circle cx="12" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" />
                  <rect x="4" y="14" width="16" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              }
            />

            <FeatureCard
              title="Streaming"
              desc="Responses stream in real-time for a fluid chat experience."
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M3 12h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M7 8v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M17 8v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              }
            />
          </div>
        </section>

        <section className="mt-12 mb-24 bg-gradient-to-r from-indigo-50 to-pink-50 dark:from-transparent dark:to-transparent rounded-xl p-8">
          <div className="max-w-3xl">
            <h4 className="text-xl font-semibold mb-2">Ready to try it out?</h4>
            <p className="text-zinc-600 dark:text-zinc-300 mb-4">
              Click the launch button to open the chat UI. Attach files (images or PDFs) and ask the assistant to
              analyze them.
            </p>
            <div className="flex gap-3">
              <Link href="/chat" className="px-5 py-3 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700 transition">
                Launch chat
              </Link>
              <a
                href="https://example.com"
                className="px-4 py-3 rounded-md border border-zinc-200 dark:border-zinc-800 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800 transition"
              >
                Learn more
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-zinc-600 dark:text-zinc-400">© {new Date().getFullYear()} Doc Reader. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ title, desc, icon }: { title: string; desc: string; icon: React.ReactNode }) {
  return (
    <div className="p-4 rounded-lg bg-white dark:bg-zinc-800 shadow-sm border border-zinc-100 dark:border-zinc-800">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-md bg-zinc-100 dark:bg-zinc-700 flex items-center justify-center">{icon}</div>
        <h5 className="text-sm font-semibold">{title}</h5>
      </div>
      <p className="text-sm text-zinc-600 dark:text-zinc-300">{desc}</p>
    </div>
  );
}
