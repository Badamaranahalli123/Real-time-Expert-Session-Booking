import { useParams, useNavigate } from "react-router-dom";
import API from "../api";
import BookingForm from "../components/BookingForm";

export default function Booking() {
  const { expertId } = useParams();
  const navigate = useNavigate();

  const handleSubmit = async form => {
    try {
      await API.post("/bookings", {
        ...form,
        expert: expertId
      });
      alert("Booking Successful!");
      navigate("/my-bookings");
    } catch (err) {
      alert(err.response?.data?.message || "Error booking");
    }
  };

  return (
    <div>
      <h2>Book Session</h2>
      <BookingForm onSubmit={handleSubmit} />
    </div>
  );
}