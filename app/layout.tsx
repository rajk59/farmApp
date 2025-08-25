import './globals.css'
import { Inter } from 'next/font/google'
import { AuthProvider } from './context/AuthContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'FarmTech Pro - AgriTech Solutions Pvt. Ltd.',
  description: 'Smart Agriculture Management Platform by AgriTech Solutions Pvt. Ltd. - Empowering farmers with intelligent tools for sustainable and profitable agriculture',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}