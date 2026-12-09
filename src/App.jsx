
import { useState } from "react";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    category: "Academic",
    description: ""
  });

  const [records, setRecords] = useState([]);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    setRecords([...records, { ...form, id: Date.now() }]);

    setForm({
      name: "",
      email: "",
      category: "Academic",
      description: ""
    });
  }

  return (
    <div className="container">
      <h1>Complaint and Grievance Portal</h1>

      <form onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label>Complaint Category</label>
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
        >
          <option>Academic</option>
          <option>Hostel</option>
          <option>Fees</option>
          <option>Transport</option>
          <option>Other</option>
        </select>

        <label>Complaint Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          required
        />

        <button type="submit">Submit Complaint</button>
      </form>

      <h2>Submitted Complaints</h2>

      {records.length === 0 ? (
        <p>No complaints submitted yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Category</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record) => (
              <tr key={record.id}>
                <td>{record.name}</td>
                <td>{record.email}</td>
                <td>{record.category}</td>
                <td>{record.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;
