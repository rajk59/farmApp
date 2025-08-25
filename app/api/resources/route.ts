import { NextResponse } from 'next/server'
import { resourceDB } from '../../../lib/database/resourceHub'

export async function GET() {
  try {
    const equipment = resourceDB.getMaintenanceDue()
    const inventory = resourceDB.getInventory()
    
    const stats = {
      totalEquipment: equipment.length,
      activeEquipment: equipment.filter(e => e.status === 'Active').length,
      totalInventory: inventory.length,
      lowStockItems: inventory.filter(i => i.status === 'Low Stock').length,
      maintenanceDue: equipment.filter(e => e.maintenance_status === 'Due Soon').length
    }
    
    return NextResponse.json({ equipment, inventory, stats })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch resources' }, { status: 500 })
  }
}