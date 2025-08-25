import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { action, email, password, name, location } = await request.json()

    if (action === 'login') {
      // Simple demo login - accepts any email/password
      if (!email || !password) {
        return NextResponse.json({ error: 'Email and password required' }, { status: 400 })
      }

      return NextResponse.json({
        user: {
          id: 1,
          name: name || 'Demo User',
          email,
          location: location || 'Demo Location'
        }
      })
    }

    if (action === 'register') {
      if (!email || !password || !name) {
        return NextResponse.json({ error: 'All fields required' }, { status: 400 })
      }

      return NextResponse.json({
        user: {
          id: 1,
          name,
          email,
          location: location || 'Demo Location'
        }
      })
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  } catch (error) {
    return NextResponse.json({ error: 'Authentication failed' }, { status: 500 })
  }
}