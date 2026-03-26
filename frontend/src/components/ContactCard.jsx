import { Link } from "react-router-dom";

const ContactCard = ({ contact, onDelete }) => {
  return (
    <div className="card">
      <h3>{contact.name}</h3>
      <p><strong>Email:</strong> {contact.email}</p>
      <p><strong>Phone:</strong> {contact.phone}</p>
      <p><strong>Company:</strong> {contact.company || "N/A"}</p>
      <p><strong>Address:</strong> {contact.address || "N/A"}</p>

      <div className="card-buttons">
        <Link to={`/edit/${contact._id}`}>
          <button>Edit</button>
        </Link>
        <button className="delete-btn" onClick={() => onDelete(contact._id)}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default ContactCard;