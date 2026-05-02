import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

// GET /api/demand - Aggregate demand vs production
export async function GET() {
  try {
    // In a real application, you would group and aggregate using Prisma's groupBy
    // For demo, we'll fetch demand and production to construct the Red/Yellow/Green logic
    
    const demands = await prisma.demandData.findMany({ include: { crop: true } })
    const production = await prisma.productionRecord.findMany({ include: { crop: true, parcel: true } })

    const analysis = demands.map(demand => {
      // Find all production for this crop in this district
      const matchingProd = production.filter(p => 
        p.cropId === demand.cropId && p.parcel.district === demand.district
      )
      
      const totalProd = matchingProd.reduce((sum, p) => sum + p.expected_yield, 0)
      
      let status = 'YELLOW'
      const ratio = totalProd / demand.demand_quantity
      if (ratio > 1.1) status = 'RED' // Overproduction
      else if (ratio < 0.9) status = 'GREEN' // Deficit, high demand
      
      return {
        district: demand.district,
        crop: demand.crop.name,
        demand: demand.demand_quantity,
        production: totalProd,
        status
      }
    })

    return NextResponse.json(analysis)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to calculate demand' }, { status: 500 })
  }
}
