import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'

// GET /api/parcels - Get all parcels
export async function GET() {
  try {
    const parcels = await prisma.surveyParcel.findMany({
      include: {
        owner: true,
        productionRecords: {
          include: { crop: true }
        }
      }
    })
    return NextResponse.json(parcels)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch parcels' }, { status: 500 })
  }
}

// POST /api/parcels - Create a new parcel
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { survey_number, village, mandal, district, area_acres, polygon_coordinates, ownerId } = body

    const newParcel = await prisma.surveyParcel.create({
      data: {
        survey_number,
        village,
        mandal,
        district,
        area_acres: parseFloat(area_acres),
        polygon_coordinates: JSON.stringify(polygon_coordinates),
        ownerId
      }
    })

    return NextResponse.json(newParcel, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create parcel' }, { status: 500 })
  }
}
