
const amenities = [
  'Resort Style Pool',
  'Fitness Center',
  'Pet Friendly',
  'High-Speed Internet',
  'Smart Home Features',
  'Private Parking'
]

export default function Amenities() {
  return (
    <section className="section">
      <h2>Amenities</h2>
      <div className="grid">
        {amenities.map((item, index) => (
          <div className="card" key={index}>{item}</div>
        ))}
      </div>
    </section>
  )
}
