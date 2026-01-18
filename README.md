[Live Demo](https://hotel-room-reservation-seven.vercel.app/)

📌 Project Title
Hotel Room Reservation System

🧠 Problem Statement
Design and implement a hotel room reservation system that optimally assigns rooms based on minimum travel time while following booking constraints.

🏨 Hotel Structure
Floors 1–9: 10 rooms each (101–110, 201–210, … 901–910)
Floor 10: 7 rooms (1001–1007)
Lift and staircase located on the left side of the building
Rooms arranged from left to right, closest to lift first

⏱ Travel Time Rules
Horizontal travel: 1 minute per adjacent room
Vertical travel: 2 minutes per floor

Formula:
Travel Time = |floor1 - floor2| × 2 + |position1 - position2|

📋 Booking Rules
A guest can book maximum 5 rooms at a time
Priority is given to rooms on the same floor
If unavailable, rooms across floors are selected to minimize total travel time

✨ Features
Book rooms dynamically
Random room occupancy generation
Reset entire booking
Visual representation of hotel layout
Optimized room selection based on travel time

🛠 Tech Stack
React (Vite)
JavaScript
CSS

Vercel (Deployment)
[Live Demo](https://hotel-room-reservation-seven.vercel.app/)

🔗 Live Application:
👉 Add your Vercel live link here

📂 Repository

This repository contains the complete source code for the Hotel Room Reservation System developed as part of the Unstop SDE-3 Assessment.
