import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../api";
import SlotList from "../components/SlotList";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

export default function ExpertDetail() {
  const { id } = useParams();
  const [expert, setExpert] = useState(null);

  const fetchExpert = async () => {
    const res = await API.get(`/experts/${id}`);
    setExpert(res.data);
  };

  useEffect(() => {
    fetchExpert();

    socket.on("slotBooked", data => {
      if (data.expertId === id) {
        fetchExpert();
      }
    });

    return () => socket.off("slotBooked");
  }, []);

  if (!expert) return <p>Loading...</p>;

  return (
    <div>
      <h2>{expert.name}</h2>
      <SlotList availableSlots={expert.availableSlots} />
      <Link to={`/booking/${expert._id}`}>Book Now</Link>
    </div>
  );
}