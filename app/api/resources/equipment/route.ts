import { NextRequest, NextResponse } from 'next/server'
import { resourceDB } from '../../../../lib/database/resourceHub'

export async function GET() {
  try {
    const equipment = resourceDB.getMaintenanceDue()
    return NextResponse.json({ equipment })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch equipment' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { id, next_maintenance_date } = await request.json()
    resourceDB.updateEquipmentMaintenance(id, next_maintenance_date)
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update equipment' }, { status: 500 })
  }
}