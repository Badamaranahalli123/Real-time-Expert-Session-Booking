import { useState } from "react";

export default function BookingForm({ onSubmit }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    timeSlot: "",
    notes: ""
  });

  const handleSubmit = e => {
    e.preventDefault();

    if (!form.name || !form.email || !form.phone || !form.date || !form.timeSlot) {
      alert("All fields required");
      return;
    }

    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Name" onChange={e => setForm({...form, name: e.target.value})}/>
      <input placeholder="Email" onChange={e => setForm({...form, email: e.target.value})}/>
      <input placeholder="Phone" onChange={e => setForm({...form, phone: e.target.value})}/>
      <input placeholder="Date" onChange={e => setForm({...form, date: e.target.value})}/>
      <input placeholder="Time Slot" onChange={e => setForm({...form, timeSlot: e.target.value})}/>
      <textarea placeholder="Notes" onChange={e => setForm({...form, notes: e.target.value})}/>
      <button type="submit">Submit</button>
    </form>
  );
}