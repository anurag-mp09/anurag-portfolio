
import { useState } from "react";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const { name, email, message } = formData;

    if (!name || !email || !message) {
      alert("Please fill all fields");
      return;
    }

    const subject = encodeURIComponent(
      "Portfolio Contact from " + name
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
    );

    window.location.href =
      `mailto:ar.rajputmp09@gmail.com?subject=${subject}&body=${body}`;

    setFormData({
      name: "",
      email: "",
      message: ""
    });
  }

  return (
    <section className="section" id="contact">

      <h2 className="section-title">Contact Me</h2>

      <div className="contact-container">

        <div className="contact-info">
          <h3>Let's Work Together!</h3>

          <p>
            I am looking for MERN Stack Internship
            opportunities.
          </p>

          <p>📍 Indore, Madhya Pradesh</p>

          <p>📧 ar.rajputmp09@gmail.com</p>

          <a href="https://github.com/anurag-mp09">
            GitHub
          </a>

          <br />

          <a href="https://www.linkedin.com/in/anurag-rajput-400a32359/">
            LinkedIn
          </a>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;
