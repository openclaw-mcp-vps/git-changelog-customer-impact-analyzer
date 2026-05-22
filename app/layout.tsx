import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Git Changelog & Customer Impact Analyzer',
  description: 'Generate customer-facing changelogs from git commits. Analyze commit messages and diffs using AI to categorize changes by customer impact and produce polished release notes.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c227a715-6aa1-4368-923d-af63dff58323"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
