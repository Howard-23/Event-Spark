export type Ticket = {
  id: string
  name: string
  price: number
  perks: string[]
}

export const tickets: Ticket[] = [
  { id: 'general', name: 'General Admission', price: 99, perks: ['Access to all talks', 'Coffee & snacks'] },
  { id: 'vip', name: 'VIP', price: 249, perks: ['Front seating', 'VIP lounge', 'Swag bag'] },
  { id: 'student', name: 'Student', price: 49, perks: ['Discounted pass', 'Access to workshops'] }
]
