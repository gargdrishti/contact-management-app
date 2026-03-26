import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ContactForm from "../components/ContactForm";
import API from "../services/api";

const EditContact = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [contact, setContact] = useState(null);

  useEffect(() => {
    const fetchContact = async () => {
      try {
        const res = await API.get(`/contacts/${id}`);
        setContact(res.data);
      } catch (error) {
        console.log(error);
        alert("Failed to load contact");
      }
    };

    fetchContact();
  }, [id]);

  const handleUpdateContact = async (formData) => {
    try {
      await API.put(`/contacts/${id}`, formData);
      alert("Contact updated successfully");
      navigate("/");
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Failed to update contact");
    }
  };

  return (
    <div className="container">
      <h1>Edit Contact</h1>
      {contact && (
        <ContactForm
          onSubmit={handleUpdateContact}
          initialData={contact}
          buttonText="Update Contact"
        />
      )}
    </div>
  );
};

export default EditContact;