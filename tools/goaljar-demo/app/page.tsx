import { Brand } from '@/components/brand'
import Link from 'next/link'
import { ArrowRight, LockKeyhole, Wallet, Target } from 'lucide-react'
import { Button } from '@/components/ui/button'
export default function Page() {
 return <main className="max-w-5xl mx-auto px-6 py-16 md:py-28"><div className="mb-8"><Brand/></div><p className="text-primary font-semibold mb-6">Interactive product demo</p><h1 className="text-5xl md:text-7xl font-bold tracking-tight max-w-3xl">Make room for what matters.</h1><p className="text-xl text-muted-foreground max-w-2xl mt-8 mb-10">Set a target. Save at your own pace. Your GoalJar unlocks automatically when you reach it.</p><Button asChild size="lg"><Link href="/dashboard">Explore the demo <ArrowRight /></Link></Button><p className="text-sm text-muted-foreground mt-4">No signup. A sample wallet is ready for you.</p><div className="grid md:grid-cols-3 gap-6 mt-20">{[[Target,'A goal, not a deadline','Choose a name and target. No mandatory dates.'],[LockKeyhole,'A little commitment','Funds stay locked until completion, with a full-balance early release after notice.'],[Wallet,'Back to your wallet','Reach your target and the full saved balance becomes available automatically.']].map(([Icon,title,description]) => { const I = Icon as typeof Target; return <section key={String(title)} className="rounded-2xl border bg-card p-6"><I className="text-primary mb-4"/><h2 className="font-semibold text-lg">{String(title)}</h2><p className="text-muted-foreground mt-2">{String(description)}</p></section>})}</div></main>
}

