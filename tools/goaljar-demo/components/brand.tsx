import Image from 'next/image'
import Link from 'next/link'
export function Brand() {
 return <Link href="/" aria-label="GoalJar home" className="inline-flex items-center gap-3 text-xl font-bold text-primary"><Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/logo.png`} alt="" width={48} height={48} priority/><span>GoalJar</span></Link>
}

