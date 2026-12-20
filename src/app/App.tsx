import { getOrder } from '@/entities/order'
import { OrderPage } from '@/pages/order'

const order = getOrder()

export function App() {
  return <OrderPage order={order} />
}
