export const travelTime = (a, b) => {
  return Math.abs(a.floor - b.floor) * 2 + Math.abs(a.position - b.position);
};

export const bookRooms = (floors, count) => {
  let best = null;
  let minTime = Infinity;

  // same floor
  for(let f of floors) {
    let available = f.rooms.filter(r => !r.booked);

    if (available.length >= count) {
      for(let i=0; i <= available.length - count; i++) {
        let slice = available.slice(i, i + count);
        let time = travelTime(slice[0], slice[slice.length - 1]);

        if(time < minTime) {
          minTime = time;
          best = slice;
        }
      }
    }
  }

  // cross floor 
  if (!best) {
    let all = floors.flatMap(f =>
      f.rooms.filter(r => !r.booked)
    );

    for(let i=0; i <= all.length - count; i++) {
      let slice = all.slice(i, i + count);
      let time = travelTime(slice[0], slice[slice.length - 1]);

      if (time < minTime) {
        minTime = time;
        best = slice;
      }
    }
  }

  return best;
};
