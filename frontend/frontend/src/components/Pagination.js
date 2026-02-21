export default function Pagination({ total, page, setPage, limit = 5 }) {
  const totalPages = Math.ceil(total / limit);

  return (
    <div style={{ marginTop: 20 }}>
      {Array.from({ length: totalPages }).map((_, i) => (
        <button
          key={i}
          onClick={() => setPage(i + 1)}
          style={{
            margin: 5,
            backgroundColor: page === i + 1 ? "#333" : "#ccc",
            color: "#fff"
          }}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
}