export default function Room({ room }) {
  return (
    <div style={{
        width: 40, height: 40,
        border: "1px solid black",
        margin: 4, fontSize: 10,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: room.booked ? "#f65a5a" : "#86cfef"
      }}>
        {room.id}
    </div>
  );
}
