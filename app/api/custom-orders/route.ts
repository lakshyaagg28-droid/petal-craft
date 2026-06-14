// app/api/custom-orders/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function POST(request: Request) {
  try {
    const data = await request.json()
    
    // Create database entry
    const customOrder = await prisma.customOrder.create({
      data: {
        occasion: data.occasion,
        flowerTypes: JSON.stringify(data.flowerTypes),
        colors: JSON.stringify(data.colors),
        budgetRange: data.budgetRange,
        cardMessage: data.cardMessage || null,
        recipientName: data.recipientName,
        specialInstruction: data.specialInstruction || null,
        clientName: data.clientName,
        clientPhone: data.clientPhone,
        clientWhatsApp: data.clientWhatsApp,
        referenceImage: data.referenceImage || null,
        preferredDelivery: new Date(data.preferredDelivery),
        status: 'pending',
      },
    })

    return NextResponse.json({ id: customOrder.id, success: true })
  } catch (err: any) {
    console.error('API Error saving custom order:', err)
    return NextResponse.json({ error: err.message || 'Error occurred' }, { status: 500 })
  }
}

export async function GET() {
  try {
    const orders = await prisma.customOrder.findMany({
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(orders)
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error occurred' }, { status: 500 })
  }
}
