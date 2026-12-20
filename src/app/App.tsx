import { getOrder } from '@/entities/order'

const order = getOrder()

export function App() {
  return <h1>Заявка №{order.number}</h1>
}
