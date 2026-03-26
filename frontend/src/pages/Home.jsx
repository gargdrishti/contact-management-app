import { useEffect, useState } from "react";
import API from "../services/api";
import ContactCard from "../components/ContactCard";
import SearchBar from "../components/SearchBar";
import { Link } from "react-router-dom";

const Home = () => {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");

  const fetchContacts = async () => {
    try {
      const res = await API.get(`/contacts?search=${search}`);
      setContacts(res.data);
    } catch (error) {
      console.log(error);
      alert("Failed to fetch contacts");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this contact?");
    if (!confirmDelete) return;

    try {
      await API.delete(`/contacts/${id}`);
      fetchContacts();
    } catch (error) {
      console.log(error);
      alert("Failed to delete contact");
    }
  };

  useEffect(() => {
    fetchContacts();
  }, [search]);

  return (
    <div className="container">
      <div className="top-bar">
        <h1>Contact Manager</h1>
        <Link to="/add">
          <button>Add Contact</button>
        </Link>
      </div>

      <SearchBar search={search} setSearch={setSearch} />

      <div className="contact-grid">
        {contacts.length > 0 ? (
          contacts.map((contact) => (
            <ContactCard key={contact._id} contact={contact} onDelete={handleDelete} />
          ))
        ) : (
          <p>No contacts found.</p>
        )}
      </div>
    </div>
  );
};

export default Home;