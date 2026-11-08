'use client'
import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { DemoScreen } from '@/components/demo-screen'
function Detail() { const params = useSearchParams(); return <DemoScreen goalId={params.get('id') || 'missing'}/> }
export default function Page() { return <Suspense fallback={<p className="p-10">Loading GoalJar…</p>}><Detail/></Suspense> }
