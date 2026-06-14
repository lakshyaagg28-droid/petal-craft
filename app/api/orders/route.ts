// app/api/orders/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function POST(request: Request) {
  try {
    const data = await request.json()
    
    // Create new order relational database records
    const order = await prisma.order.create({
      data: {
        userId: data.userId || null,
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerPhone: data.customerPhone,
        customerAddress: data.customerAddress,
        totalAmount: data.totalAmount,
        status: 'pending',
        paymentStatus: data.paymentStatus || 'paid', // sandbox payments default to success
        paymentMethod: data.paymentMethod || 'razorpay',
        razorpayOrderId: 'rzp_order_' + Math.random().toString(36).substring(2, 11),
        razorpayPaymentId: 'rzp_pay_' + Math.random().toString(36).substring(2, 11),
        orderItems: {
          create: data.items.map((item: any) => ({
            productId: item.product.id,
            quantity: item.quantity,
            price: item.price,
            size: item.size,
            color: item.color,
          })),
        },
      },
      include: {
        orderItems: true
      }
    })

    return NextResponse.json({ id: order.id, success: true })
  } catch (err: any) {
    console.error('API Error saving order:', err)
    return NextResponse.json({ error: err.message || 'Error occurred' }, { status: 500 })
  }
}

export async function GET() {
  try {
    const orders = await prisma.order.findMany({
      include: { 
        orderItems: { 
          include: { 
            product: true 
          } 
        } 
      },
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json(orders)
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error occurred' }, { status: 500 })
  }
}
