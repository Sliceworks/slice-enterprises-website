import type { Metadata } from 'next'
import { DemoProvider } from '@/components/demo-provider'
import './globals.css'
const logo = `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/logo.png`
export const metadata: Metadata = { title: 'GoalJar · Interactive demo', description: 'Explore GoalJar with simulated funds.', icons: { icon: logo, apple: logo } }
export default function RootLayout({ children }: { children: React.ReactNode }) {
 return <html lang="en"><body className="font-sans antialiased"><div className="bg-primary text-primary-foreground text-center text-sm py-2 px-4">Demo — simulated funds · No real accounts or payments</div><DemoProvider>{children}</DemoProvider></body></html>
}
