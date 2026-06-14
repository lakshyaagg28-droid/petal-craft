// app/api/custom-orders/[id]/route.ts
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
    
    const updated = await prisma.customOrder.update({
      where: { id },
      data: {
        status: data.status,
      },
    })
    
    return NextResponse.json(updated)
  } catch (err: any) {
    console.error('Error updating custom order:', err)
    return NextResponse.json({ error: err.message || 'Error occurred' }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: Context) {
  try {
    const { id } = await params
    await prisma.customOrder.delete({
      where: { id },
    })
    return NextResponse.json({ success: true })
  } catch (err: any) {
    console.error('Error deleting custom order:', err)
    return NextResponse.json({ error: err.message || 'Error occurred' }, { status: 500 })
  }
}
