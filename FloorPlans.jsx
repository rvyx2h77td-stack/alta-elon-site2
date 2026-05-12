
const plans = [
  { name: '1 Bedroom', price: '$1,450/mo', size: '720 sq ft' },
  { name: '2 Bedroom', price: '$1,950/mo', size: '1,020 sq ft' },
  { name: '3 Bedroom', price: '$2,450/mo', size: '1,420 sq ft' }
]

export default function FloorPlans() {
  return (
    <section className="section dark">
      <h2>Floor Plans</h2>
      <div className="grid">
        {plans.map((plan, index) => (
          <div className="card" key={index}>
            <h3>{plan.name}</h3>
            <p>{plan.price}</p>
            <p>{plan.size}</p>
            <button>View Details</button>
          </div>
        ))}
      </div>
    </section>
  )
}
