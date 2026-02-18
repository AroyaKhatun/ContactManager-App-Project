import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [editId, setEditId] = useState(null);

  const fetchContacts = () => {
    axios.get("http://localhost:5000/api/contacts")
      .then(res => setContacts(res.data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      axios.put(`http://localhost:5000/api/contacts/${editId}`, {
        name, phone, email
      })
      .then(() => {
        fetchContacts();
        setEditId(null);
        setName("");
        setPhone("");
        setEmail("");
      })
      .catch(err => console.log(err));
    } else {
      axios.post("http://localhost:5000/api/contacts", {
        name, phone, email
      })
      .then(res => {
        setContacts([...contacts, res.data]);
        setName("");
        setPhone("");
        setEmail("");
      })
      .catch(err => console.log(err));
    }
  };

  const handleEdit = (contact) => {
    setEditId(contact._id);
    setName(contact.name);
    setPhone(contact.phone);
    setEmail(contact.email);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");
    if (!confirmDelete) return;

    axios.delete(`http://localhost:5000/api/contacts/${id}`)
      .then(() => fetchContacts())
      .catch(err => console.log(err));
  };

  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(search.toLowerCase()) ||
    contact.phone.includes(search) ||
    contact.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-container">
      <h2>📞 Contact Manager</h2>

      <input
        className="search-box"
        type="text"
        placeholder="Search by name, phone or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">
          {editId ? "Update Contact" : "Add Contact"}
        </button>
      </form>

      {filteredContacts.map((contact) => (
        <div key={contact._id} className="contact-card">
          <p><b>Name:</b> {contact.name}</p>
          <p><b>Phone:</b> {contact.phone}</p>
          <p><b>Email:</b> {contact.email}</p>

          <div className="contact-actions">
            <button onClick={() => handleEdit(contact)}>Edit</button>
            <button onClick={() => handleDelete(contact._id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;
