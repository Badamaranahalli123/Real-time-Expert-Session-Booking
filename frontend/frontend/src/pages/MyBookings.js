import { useState } from "react";
import API from "../api";

export default function MyBookings() {
  const [email, setEmail] = useState("");
  const [bookings, setBookings] = useState([]);
  const [searched, setSearched] = useState(false);

  const fetchBookings = async () => {
    try {
      const res = await API.get(`/bookings?email=${email.trim()}`);

      // Filter out broken records (expert null)
      const validBookings = res.data.filter(
        (b) => b.expert !== null
      );

      setBookings(validBookings);
      setSearched(true);

    } catch (error) {
      alert("Error fetching bookings");
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h2>My Bookings</h2>

      <div style={{ marginBottom: "15px" }}>
        <input
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ marginRight: "10px", padding: "5px" }}
        />
        <button onClick={fetchBookings}>Search</button>
      </div>

      {searched && bookings.length === 0 && (
        <p>No bookings found</p>
      )}

      {bookings.map((b) => (
        <div
          key={b._id}
          style={{
            border: "1px solid #ccc",
            marginTop: "15px",
            padding: "10px",
            borderRadius: "6px"
          }}
        >
          <h4>{b.expert.name}</h4>

          <p>
            {b.date} - {b.timeSlot}
          </p>

          <p
            style={{
              color:
                b.status === "Pending"
                  ? "orange"
                  : b.status === "Confirmed"
                  ? "green"
                  : "gray"
            }}
          >
            Status: {b.status}
          </p>
        </div>
      ))}
    </div>
  );
}