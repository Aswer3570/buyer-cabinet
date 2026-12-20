import { z } from 'zod'

const kopecks = z.number().int().nonnegative()

const requestedItem = z.object({
  id: z.number().int(),
  clientName: z.string().min(1),
  quantity: z.number().positive(),
  unit: z.string().min(1),
})

const matchedItem = requestedItem.extend({
  status: z.literal('matched'),
  supplierName: z.string().min(1),
  supplierSku: z.string().min(1),
  unitPriceKopecks: kopecks,
  lineTotalKopecks: kopecks,
  shippingEta: z.string().min(1).nullable(),
})

// У позиции без предложения нет полей цены, поэтому показать её как «0 ₽» нельзя.
const pendingItem = requestedItem.extend({ status: z.literal('pending') })
const unavailableItem = requestedItem.extend({ status: z.literal('unavailable') })
const excludedItem = requestedItem.extend({ status: z.literal('excluded') })

export const orderSchema = z.object({
  number: z.string().min(1),
  paymentStatus: z.enum(['unpaid', 'paid']),
  payer: z.object({
    name: z.string().min(1),
    inn: z.string(),
    kpp: z.string(),
    address: z.string(),
    email: z.string(),
    note: z.string(),
  }),
  invoice: z
    .object({
      number: z.string().min(1),
      filename: z.string().min(1),
      url: z.string().startsWith('/'),
      note: z.string(),
    })
    .nullable(),
  items: z
    .array(
      z.discriminatedUnion('status', [matchedItem, pendingItem, unavailableItem, excludedItem]),
    )
    .min(1),
})

export type Order = z.infer<typeof orderSchema>
export type OrderItem = Order['items'][number]
export type MatchedItem = z.infer<typeof matchedItem>
