import { NextResponse } from 'next/server'
import { getVisitStats } from '@/lib/analytics'

export async function GET() {
  const stats = await getVisitStats()
  return NextResponse.json(stats)
}
