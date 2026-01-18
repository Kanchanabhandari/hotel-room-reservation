export const generateHotel = () => {
  const floors = [];

  for(let f=1; f <= 10; f++) {
    let rooms = [];
    let roomCount = f === 10 ? 7 : 10;

    for(let r=1; r <= roomCount; r++) {
      rooms.push({
        id: f * 100 + r,
        floor: f,
        position: r,
        booked: false
      });
    }
    
    floors.push({ floor: f, rooms });
  }

  return floors;
};
