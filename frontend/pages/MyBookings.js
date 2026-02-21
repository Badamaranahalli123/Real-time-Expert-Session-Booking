import { useState } from "react";
import API from "../api";

export default function MyBookings() {
  const [email, setEmail] = useState("");
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    const res = await API.get(`/bookings?email=${email}`);
    setBookings(res.data);
  };

  return (
    <div>
      <h2>My Bookings</h2>

      <input
        placeholder="Enter Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <button onClick={fetchBookings}>Search</button>

      {bookings.map(b => (
        <div key={b._id} style={{ border: "1px solid #ccc", margin: 10 }}>
          <h4>{b.expert.name}</h4>
          <p>{b.date} - {b.timeSlot}</p>
          <p>Status: {b.status}</p>
        </div>
      ))}
    </div>
  );
}