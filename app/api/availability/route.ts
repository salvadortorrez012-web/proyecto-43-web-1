export const dynamic = 'force-dynamic'

import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const date = searchParams.get('date')
  const slug = searchParams.get('slug')

  if (!date || !slug) {
    return NextResponse.json({ error: 'Missing date or slug' }, { status: 400 })
  }

  try {
    const [blocks, bookings] = await Promise.all([
      db.availabilityBlock.list({ date }),
      db.booking.findMany({ where: { date, status: 'confirmed' } }),
    ])

    // Filter relevant blocks and bookings for this slug
    const relevantBlocks = blocks.filter((b) => b.slug === null || b.slug === slug)
    const relevantBookings = bookings.filter((b) => b.slug === slug)

    // Check if there's a whole-day block
    const wholeDayBlock = relevantBlocks.find((b) => !b.time)
    if (wholeDayBlock) {
      return NextResponse.json({
        available: false,
        reason: wholeDayBlock.reason ?? 'This date is not available for bookings.',
        blockedTimes: []
      })
    }

    // Collect blocked times from specific time blocks and bookings
    const blockedTimes = new Set<string>()
    relevantBlocks.forEach((b) => {
      if (b.time) blockedTimes.add(b.time)
    })
    relevantBookings.forEach((b) => {
      if (b.time) blockedTimes.add(b.time)
    })

    return NextResponse.json({ available: true, blockedTimes: Array.from(blockedTimes) })
  } catch {
    // On DB error, allow booking — don't block users due to infrastructure issues
    return NextResponse.json({ available: true, blockedTimes: [] })
  }
}
