import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Clean up existing data
  await prisma.buyerRequest.deleteMany()
  await prisma.demandData.deleteMany()
  await prisma.productionRecord.deleteMany()
  await prisma.crop.deleteMany()
  await prisma.category.deleteMany()
  await prisma.surveyParcel.deleteMany()
  await prisma.user.deleteMany()

  // 1. Create Categories
  const catCereals = await prisma.category.create({ data: { name: 'Cereals' } })
  const catVegetables = await prisma.category.create({ data: { name: 'Vegetables' } })

  // 2. Create Crops
  const rice = await prisma.crop.create({ data: { name: 'Rice', categoryId: catCereals.id } })
  const wheat = await prisma.crop.create({ data: { name: 'Wheat', categoryId: catCereals.id } })
  const tomato = await prisma.crop.create({ data: { name: 'Tomato', categoryId: catVegetables.id } })

  // 3. Create Users
  const farmer = await prisma.user.create({
    data: { name: 'Raju Farmer', email: 'farmer@agri.test', role: 'FARMER', district: 'District A', village: 'Village X' }
  })
  const buyer = await prisma.user.create({
    data: { name: 'Fresh Foods Co', email: 'buyer@agri.test', role: 'BUYER', district: 'District A' }
  })
  const admin = await prisma.user.create({
    data: { name: 'Agri Admin', email: 'admin@agri.test', role: 'ADMIN' }
  })

  // 4. Create Survey Parcels (Sample Polygon coordinates)
  const parcel1 = await prisma.surveyParcel.create({
    data: {
      survey_number: 'SURV-101',
      village: 'Village X',
      mandal: 'Mandal Y',
      district: 'District A',
      area_acres: 5.5,
      ownerId: farmer.id,
      polygon_coordinates: JSON.stringify([
        [17.4300, 78.4300],
        [17.4320, 78.4300],
        [17.4320, 78.4320],
        [17.4300, 78.4320]
      ])
    }
  })

  const parcel2 = await prisma.surveyParcel.create({
    data: {
      survey_number: 'SURV-102',
      village: 'Village Z',
      mandal: 'Mandal Y',
      district: 'District B',
      area_acres: 10.0,
      ownerId: farmer.id,
      polygon_coordinates: JSON.stringify([
        [17.4500, 78.4500],
        [17.4550, 78.4500],
        [17.4550, 78.4550],
        [17.4500, 78.4550]
      ])
    }
  })

  // 5. Create Production Records
  await prisma.productionRecord.create({
    data: {
      parcelId: parcel1.id,
      cropId: rice.id,
      acres: 5.5,
      expected_yield: 12000,
      start_date: new Date('2024-01-01'),
      harvest_date: new Date('2024-06-01')
    }
  })

  await prisma.productionRecord.create({
    data: {
      parcelId: parcel2.id,
      cropId: tomato.id,
      acres: 10.0,
      expected_yield: 25000,
      start_date: new Date('2024-03-01'),
      harvest_date: new Date('2024-07-15')
    }
  })

  // 6. Create Demand Data
  // Rice in District A: Demand 15000 (Production 12000 -> Green: Prod < Demand)
  await prisma.demandData.create({
    data: { district: 'District A', cropId: rice.id, demand_quantity: 15000 }
  })
  
  // Tomato in District B: Demand 10000 (Production 25000 -> Red: Prod > Demand)
  await prisma.demandData.create({
    data: { district: 'District B', cropId: tomato.id, demand_quantity: 10000 }
  })

  // 7. Create Buyer Request
  await prisma.buyerRequest.create({
    data: {
      buyerId: buyer.id,
      cropId: rice.id,
      district: 'District A',
      quantity: 5000,
      status: 'PENDING'
    }
  })

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
