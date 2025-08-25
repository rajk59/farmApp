import { NextRequest, NextResponse } from 'next/server'
import { farmConnectDB } from '../../../lib/database/farmConnect'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search')
    
    if (search) {
      const farmers = farmConnectDB.searchFarmers(search)
      return NextResponse.json(farmers)
    }
    
    const farmers = farmConnectDB.getFarmers()
    return NextResponse.json(farmers)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch farmers' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const farmerData = await request.json()
    const newFarmer = farmConnectDB.addFarmer(farmerData)
    return NextResponse.json(newFarmer)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to add farmer' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { id, ...updates } = await request.json()
    const updatedFarmer = farmConnectDB.updateFarmer(id, updates)
    if (updatedFarmer) {
      return NextResponse.json(updatedFarmer)
    }
    return NextResponse.json({ error: 'Farmer not found' }, { status: 404 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update farmer' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = parseInt(searchParams.get('id') || '0')
    const success = farmConnectDB.deleteFarmer(id)
    if (success) {
      return NextResponse.json({ success: true })
    }
    return NextResponse.json({ error: 'Farmer not found' }, { status: 404 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete farmer' }, { status: 500 })
  }
}