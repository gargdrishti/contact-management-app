import { useNavigate } from "react-router-dom";
import ContactForm from "../components/ContactForm";
import API from "../services/api";

const AddContact = () => {
  const navigate = useNavigate();

  const handleAddContact = async (formData) => {
    try {
      await API.post("/contacts", formData);
      alert("Contact added successfully");
      navigate("/");
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Failed to add contact");
    }
  };

  return (
    <div className="container">
      <h1>Add Contact</h1>
      <ContactForm onSubmit={handleAddContact} buttonText="Add Contact" />
    </div>
  );
};

export default AddContact;