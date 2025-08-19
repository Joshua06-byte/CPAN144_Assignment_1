import { useState } from "react";

function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setSubmitted(true);
    }
  };

  return (
    <div>
      <h2>Contact Me</h2>
      {!submitted ? (
        <form onSubmit={handleSubmit} className="form">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
          />
          <button type="submit" className="btn-primary">Submit</button>
        </form>
      ) : (
        <p className="success">✅ Thanks {formData.name}, your message has been submitted!</p>
      )}
    </div>
  );
}

export default ContactPage;
