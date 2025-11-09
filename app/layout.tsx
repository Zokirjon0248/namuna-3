import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

// Sizning brendingiz uchun fontlar (hozir Geist)
const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'MSS – Universal Xizmatlar', // brend nomi va qisqacha tavsif
  description: 'MSS bilan istalgan biznes uchun onlayn sotuv va xizmat sayti', 
  generator: 'MSS Namuna site',
  // icons: {
  //   icon: [
  //     {
  //       url: '/mss-icon-light-32x32.png', // sizning logongiz, light version
  //       media: '(prefers-color-scheme: light)',
  //     },
  //     {
  //       url: '/mss-icon-dark-32x32.png', // dark version
  //       media: '(prefers-color-scheme: dark)',
  //     },
  //     {
  //       url: '/mss-icon.svg', // SVG logo
  //       type: 'image/svg+xml',
  //     },
  //   ],
  //   apple: '/mss-apple-icon.png', // Apple icon
  // },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="uz">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
