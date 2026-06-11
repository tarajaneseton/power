'use client'

import { useState } from 'react'

export default function Home() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault()
    if (email.trim()) setSubmitted(true)
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6">
      <div className="w-full max-w-[600px] text-center">
        <p className="text-2xl font-semibold uppercase tracking-[0.3em] text-foreground sm:text-3xl">
          Power
        </p>

        <h1 className="mt-6 font-serif text-2xl leading-tight text-accent sm:text-3xl">
          The anti-period-tracker that helps you get more done with less.
        </h1>

        <p className="mt-6 text-lg text-foreground/70">
          Built for bleeding women with big dreams, many plates and busy lives — POWER helps you live in rhythm with your cycle and removes the overwhelm.
        </p>

        {submitted ? (
          <p className="mt-10 text-lg text-foreground">
            Thanks — you&apos;re on the list.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 rounded-md border border-foreground/25 bg-transparent px-4 py-3 text-base text-foreground placeholder:text-foreground/40 focus:border-foreground focus:outline-none focus:ring-1 focus:ring-foreground"
            />
            <button
              type="submit"
              className="rounded-md bg-foreground px-6 py-3 text-base font-medium text-background transition-opacity hover:opacity-90"
            >
              Get early access
            </button>
          </form>
        )}
      </div>
    </main>
  )
}
