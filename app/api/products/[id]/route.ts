// app/api/products/[id]/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

interface Context {
  params: Promise<{
    id: string
  }>
}

export async function DELETE(request: Request, { params }: Context) {
  try {
    const { id } = await params
    await prisma.product.delete({
      where: { id },
    })
    return NextResponse.json({ success: true })
  } catch (err: any) {
    console.error('Error deleting product:', err)
    return NextResponse.json({ error: err.message || 'Error occurred' }, { status: 500 })
  }
}
