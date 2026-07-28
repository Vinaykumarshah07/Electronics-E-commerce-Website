import "./Contact.css";

function Contact() {
  return (
    <div className="contact-page">

      <h1>Contact Us</h1>

      <p className="contact-subtitle">
        We'd love to hear from you. Feel free to contact us.
      </p>

      <div className="contact-container">

        <div className="contact-info">

          <h2>Get in Touch</h2>

          <p><strong>📍 Address:</strong> Udaipur, Rajasthan, India</p>

          <p><strong>📞 Phone:</strong> +91 9636154833</p>

          <p><strong>📧 Email:</strong> support@electromart.com</p>

          <p><strong>🕒 Working Hours:</strong> Mon - Sat (9:00 AM - 7:00 PM)</p>

        </div>

        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <input
            type="text"
            placeholder="Subject"
          />

          <textarea
            rows="6"
            placeholder="Your Message"
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </div>
  );
}

export default Contact;