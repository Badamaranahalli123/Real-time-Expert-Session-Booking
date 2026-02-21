export default function SlotList({ availableSlots }) {
  return (
    <div>
      {availableSlots.map(dateObj => (
        <div key={dateObj.date}>
          <h4>{dateObj.date}</h4>
          {dateObj.slots.map(slot => (
            <span
              key={slot}
              style={{
                display: "inline-block",
                padding: "6px 10px",
                margin: "5px",
                border: "1px solid #aaa",
                borderRadius: "6px"
              }}
            >
              {slot}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}