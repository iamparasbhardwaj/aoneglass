import { Manrope, Inter } from 'next/font/google'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  weight: ['400', '600', '700', '800'],
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

export const metadata = {
  title: 'A ONE glass | Premium Glass Solutions in Tricity',
  description:
    'Premium Glass Solutions for Modern Spaces in Tricity. Serving Chandigarh, Mohali & Panchkula with residential, toughened, security, and laminated glass.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block"
        />
      </head>
      <body className={`${manrope.variable} ${inter.variable} bg-surface font-body text-on-surface`}>
        {children}
      </body>
    </html>
  )
}
