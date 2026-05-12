
export default function Contact() {
  return (
    <section className="section dark">
      <h2>Contact Us</h2>
      <form className="contact-form">
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Email Address" />
        <textarea placeholder="Message"></textarea>
        <button type="submit">Send Inquiry</button>
      </form>
    </section>
  )
}
