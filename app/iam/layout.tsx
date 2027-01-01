import type { Metadata } from 'next'
import './index.css'
import './App.css'

export const metadata: Metadata = {
  title: 'impetus-iam',
  icons: {
    icon: 'https://www.theimpetus.site/_next/image?url=%2FimpetusLogo.png&w=1920&q=75',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div id="root">{children}</div>
      </body>
    </html>
  )
}
