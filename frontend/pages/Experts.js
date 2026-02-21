import { useEffect, useState } from "react";
import API from "../api";
import ExpertCard from "../components/ExpertCard";
import Pagination from "../components/Pagination";
import Loader from "../components/Loader";

export default function Experts() {
  const [experts, setExperts] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchExperts = async () => {
    setLoading(true);
    const res = await API.get(`/experts?page=${page}`);
    setExperts(res.data.experts);
    setTotal(res.data.total);
    setLoading(false);
  };

  useEffect(() => {
    fetchExperts();
  }, [page]);

  return (
    <div>
      <h2>Experts</h2>

      {loading && <Loader />}

      {experts.map(expert => (
        <ExpertCard key={expert._id} expert={expert} />
      ))}

      <Pagination total={total} page={page} setPage={setPage} />
    </div>
  );
}