import Room from "./Room";

export default function Floor({ floor }) {
  return (
    <div style={{ marginBottom: 6 }}>
      <div style={{ fontWeight: "bold", marginBottom: 4 }}>
        Floor {floor.floor}
      </div>
      <div style={{ display: "flex" }}>
        {floor.rooms.map(r => (
          <Room key={r.id} room={r} />
        ))}
      </div>
    </div>
  );
}

