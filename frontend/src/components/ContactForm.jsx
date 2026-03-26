import { useState, useEffect } from "react";

const ContactForm = ({
  onSubmit,
  initialData = null,
  buttonText = "Save Contact",
}) => {
  const defaultFormData = {
    name: "",
    email: "",
    phone: "",
    company: "",
    address: "",
  };

  const [formData, setFormData] = useState(defaultFormData);

  useEffect(() => {
    if (!initialData || Object.keys(initialData).length === 0) return;

    setFormData({
      name: initialData.name || "",
      email: initialData.email || "",
      phone: initialData.phone || "",
      company: initialData.company || "",
      address: initialData.address || "",
    });
  }, [initialData]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone) {
      alert("Name, Email and Phone are required");
      return;
    }

    onSubmit(formData);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={formData.name}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
      />

      <input
        type="text"
        name="phone"
        placeholder="Phone"
        value={formData.phone}
        onChange={handleChange}
      />

      <input
        type="text"
        name="company"
        placeholder="Company"
        value={formData.company}
        onChange={handleChange}
      />

      <textarea
        name="address"
        placeholder="Address"
        value={formData.address}
        onChange={handleChange}
      ></textarea>

      <button type="submit">{buttonText}</button>
    </form>
  );
};

export default ContactForm;