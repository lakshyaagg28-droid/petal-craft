// app/api/orders/[id]/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

interface Context {
  params: Promise<{
    id: string
  }>
}

export async function PATCH(request: Request, { params }: Context) {
  try {
    const { id } = await params
    const data = await request.json()
    
    const updatedOrder = await prisma.order.update({
      where: { id },
      data: {
        status: data.status,
        paymentStatus: data.paymentStatus,
      },
    })
    
    return NextResponse.json(updatedOrder)
  } catch (err: any) {
    console.error('Error updating order:', err)
    return NextResponse.json({ error: err.message || 'Error occurred' }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: Context) {
  try {
    const { id } = await params
    await prisma.order.delete({
      where: { id },
    })
    return NextResponse.json({ success: true })
  } catch (err: any) {
    console.error('Error deleting order:', err)
    return NextResponse.json({ error: err.message || 'Error occurred' }, { status: 500 })
  }
}
