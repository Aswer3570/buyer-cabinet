import { orderSchema, type Order } from '../model/order-schema'
import orderJson from './order.json'

export function getOrder(): Order {
  return orderSchema.parse(orderJson)
}
