import { Link } from "react-router-dom";

export default function ExpertCard({ expert }) {
  return (
    <div style={cardStyle}>
      <h3>{expert.name}</h3>
      <p><strong>Category:</strong> {expert.category}</p>
      <p><strong>Experience:</strong> {expert.experience} years</p>
      <p><strong>Rating:</strong> ⭐ {expert.rating}</p>
      <Link to={`/expert/${expert._id}`}>View Details</Link>
    </div>
  );
}

const cardStyle = {
  border: "1px solid #ddd",
  padding: "15px",
  marginBottom: "10px",
  borderRadius: "8px"
};