import "./globals.css"
import AuthGate from "../components/AuthGate"
import Chrome from "../components/Chrome"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <AuthGate>
          <Chrome>{children}</Chrome>
        </AuthGate>
      </body>
    </html>
  )
}
