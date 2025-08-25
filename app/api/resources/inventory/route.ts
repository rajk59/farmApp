import { NextRequest, NextResponse } from 'next/server'
import { resourceDB } from '../../../../lib/database/resourceHub'

export async function GET() {
  try {
    const inventory = resourceDB.getInventory()
    return NextResponse.json({ inventory })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch inventory' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, quantity, unit, threshold } = await request.json()
    resourceDB.addInventoryItem(name, quantity, unit, threshold)
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to add inventory item' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { id, quantity } = await request.json()
    resourceDB.updateInventoryQuantity(id, quantity)
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update inventory' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = parseInt(searchParams.get('id') || '0')
    resourceDB.deleteInventoryItem(id)
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete inventory item' }, { status: 500 })
  }
}