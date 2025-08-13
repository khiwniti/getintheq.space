import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { QueryProvider } from '@/components/query-provider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'Khiw Nitithachot - Data & AI Solutions Engineer',
    template: '%s | Khiw Nitithachot'
  },
  description: 'Professional portfolio of Khiw Nitithachot, Data & AI Solutions Engineer. Expertise in machine learning, data engineering, and full-stack development. Building intelligent solutions with cutting-edge AI technologies.',
  keywords: [
    'Khiw Nitithachot',
    'Data Engineer',
    'AI Engineer', 
    'Machine Learning',
    'Data Science',
    'Software Engineer',
    'Python',
    'TensorFlow',
    'PyTorch',
    'React',
    'Next.js',
    'Portfolio'
  ],
  authors: [{ name: 'Khiw Nitithachot', url: 'https://getintheq.space' }],
  creator: 'Khiw Nitithachot',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://getintheq.space',
    title: 'Khiw Nitithachot - Data & AI Solutions Engineer',
    description: 'Professional portfolio showcasing AI/ML projects, data engineering solutions, and software development expertise.',
    siteName: 'Khiw Nitithachot Portfolio',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Khiw Nitithachot - Data & AI Solutions Engineer'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Khiw Nitithachot - Data & AI Solutions Engineer',
    description: 'Professional portfolio showcasing AI/ML projects, data engineering solutions, and software development expertise.',
    images: ['/og-image.jpg'],
    creator: '@khiwniti'
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
  alternates: {
    canonical: 'https://getintheq.space',
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <QueryProvider>
            {children}
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
