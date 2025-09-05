import { useState } from "react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    Name: "",
    email: "",
    textarea: "",
  });

  // handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,                     // pehle ka data rakho
      [e.target.name]: e.target.value, // jis field ka name match kare, usko update karo
    });
  };

  // handle submit
  const handleSubmit = (e) => {
    e.preventDefault(); // page reload na ho
    console.log("Form Data as Object:", formData); // pura object print karo

    // 👇 Form reset kar do submit ke baad
    setFormData({
      Name: "",
      email: "",
      textarea: "",
    });
  };

  return (
    <div className="contact-section">
      <h1>Contact Us</h1>
      <p>We would love to hear from you. Please fill out the form below.</p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="Name"
            placeholder="Enter your name"
            value={formData.Name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="textarea"
            placeholder="Write your message"
            rows="5"
            value={formData.textarea}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        <button type="submit" className="btn-submit">
          Send Message
        </button>
      </form>
    </div>
  );
}

export default Contact;
