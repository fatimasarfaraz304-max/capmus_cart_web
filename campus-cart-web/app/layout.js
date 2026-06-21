import './globals.css'
import { AuthProvider } from '@/hooks/useAuth'

export const metadata = {
  title: 'Campus Cart — CUST Islamabad',
  description: 'CUST Islamabad marketplace for students',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-cc-bg text-cc-textDark">
        <AuthProvider>
          <div className="mx-auto max-w-app min-h-screen bg-cc-bg relative">
            {children}
          </div>
        </AuthProvider>
      </body>
    </html>
  )
}
