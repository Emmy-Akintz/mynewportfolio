import { NextResponse } from 'next/server'
import { connectMongo } from '@/lib/mongodb'
import { Feedback } from '@/lib/models/Feedback'
import { getProject } from '@/lib/content/software'

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const project = searchParams.get('project')

  if (!project || !getProject(project)) {
    return NextResponse.json({ error: 'Invalid project' }, { status: 400 })
  }

  try {
    await connectMongo()
    const items = await Feedback.find({ projectSlug: project })
      .sort({ createdAt: -1 })
      .limit(50)
      .select('name message createdAt')
      .lean()

    return NextResponse.json({
      feedback: items.map((item) => ({
        name: item.name,
        message: item.message,
        createdAt: item.createdAt,
      })),
    })
  } catch {
    return NextResponse.json({ error: 'Unable to load feedback' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const projectSlug = String(body.projectSlug || '').trim()
    const name = String(body.name || '').trim()
    const email = String(body.email || '').trim().toLowerCase()
    const message = String(body.message || '').trim()

    if (!getProject(projectSlug)) {
      return NextResponse.json({ error: 'Invalid project' }, { status: 400 })
    }
    if (name.length < 2 || name.length > 80) {
      return NextResponse.json({ error: 'Please provide your name' }, { status: 400 })
    }
    if (!emailRegex.test(email) || email.length > 120) {
      return NextResponse.json({ error: 'Please provide a valid email' }, { status: 400 })
    }
    if (message.length < 5 || message.length > 2000) {
      return NextResponse.json({ error: 'Please write a longer feedback message' }, { status: 400 })
    }

    await connectMongo()

    const recent = await Feedback.countDocuments({
      email,
      projectSlug,
      createdAt: { $gte: new Date(Date.now() - 60_000) },
    })
    if (recent > 0) {
      return NextResponse.json({ error: 'Please wait a moment before submitting again' }, { status: 429 })
    }

    const created = await Feedback.create({ projectSlug, name, email, message })

    return NextResponse.json({
      feedback: {
        name: created.name,
        message: created.message,
        createdAt: created.createdAt,
      },
    })
  } catch {
    return NextResponse.json({ error: 'Unable to save feedback' }, { status: 500 })
  }
}
