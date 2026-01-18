import { useState } from "react";
import { generateHotel } from "./utils/hotelData";
import { bookRooms } from "./utils/bookingLogic";
import Floor from "./components/Floor";

export default function App() {
  const [floors, setFloors] = useState(generateHotel());
  const [count, setCount] = useState("");

  // BOOK ROOMS
  const handleBook = () => {
    const roomsCount = Number(count);

    if(roomsCount < 1 || roomsCount > 5) {
      alert("You can book between 1 to 5 rooms only");
      return;
    }

    const rooms = bookRooms(floors, roomsCount);

    if(!rooms) {
      alert("Rooms not available");
      return;
    }

    setFloors(prev => prev.map(f => ({
        ...f, 
        rooms: f.rooms.map(r =>
          rooms.some(b => b.id === r.id) ? { ...r, booked: true } : r)
      }))
    );
  };

  // random 
  const randomFill = () => {
    setFloors(prev =>
      prev.map(f => ({
        ...f,
        rooms: f.rooms.map(r => ({
          ...r, booked: Math.random() < 0.3
        }))
      }))
    );
  };

  //reset
  const resetHotel = () => {
    setFloors(generateHotel());
    setCount("");
  };

  return (
    <>
      {/* Controls */}
      <div style={{ marginBottom: 10, padding: 10, border: "1px solid #ddd", borderRadius: 6, width: "fit-content" }}>
        <input
          type="number"
          value={count}
          onChange={e => setCount(e.target.value)}
          placeholder="No of Rooms"
        />
        <button onClick={handleBook} disabled={!count}>Book</button>
        <button onClick={randomFill}>Random</button>
        <button onClick={resetHotel}>Reset</button>

        {/* Travel time info */}
        <p style={{ fontSize: 12, color: "gray", marginTop: 6 }}>
          Horizontal: 1 min/room | Vertical: 2 min/floor
        </p>
      </div>

      {/* Hotel Layout */}
      <div style={{ display: "flex" }}>
        
        {/* Lift */}
        <div
          style={{
            width: 100,
            minheight: floors.length * 60,
            border: "2px solid black",
            marginRight: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: "bold"
          }}
        >
          Lift
        </div>

        {/* Floors */}
        <div>
          {floors.map(f => (
            <Floor key={f.floor} floor={f} />
          ))}
        </div>

      </div>
    </>
  );
}
