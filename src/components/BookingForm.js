import React, { useState } from "react";

function BookingForm() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [availableTimes, setAvailableTimes] = useState([]);

  // Generate time slots based on selected date
  const handleDateChange = (e) => {
    const selectedDate = e.target.value;
    setDate(selectedDate);

    if (selectedDate) {
      // Simulated available time slots (you could replace this with API data later)
      const times = ["6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM"];
      setAvailableTimes(times);
    } else {
      setAvailableTimes([]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple validation
    if (!name || !date || !time || guests < 1) {
      setError("Please fill all fields correctly.");
      setMessage("");
      return;
    }

    setError("");
    setMessage(`✅ Table booked for ${name} on ${date} at ${time} for ${guests} guest(s).`);

    // Reset form
    setName("");
    setDate("");
    setTime("");
    setGuests(1);
    setAvailableTimes([]);
  };

  return (
    <form onSubmit={handleSubmit} aria-label="Booking Form">
      <label htmlFor="name">Full Name:</label>
      <input
        id="name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        aria-required="true"
      />

      <label htmlFor="date">Date:</label>
      <input
        id="date"
        type="date"
        value={date}
        onChange={handleDateChange}
        aria-required="true"
      />

      <label htmlFor="time">Time:</label>
      <select
        id="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        aria-required="true"
      >
        <option value="">-- Select Time --</option>
        {availableTimes.map((t, index) => (
          <option key={index} value={t}>
            {t}
          </option>
        ))}
      </select>

      <label htmlFor="guests">Number of Guests:</label>
      <input
        id="guests"
        type="number"
        min="1"
        value={guests}
        onChange={(e) => setGuests(e.target.value)}
        aria-required="true"
      />

      <button type="submit">Book Table</button>

      {error && (
        <p style={{ color: "red" }} role="alert">
          {error}
        </p>
      )}
      {message && <p style={{ color: "green" }}>{message}</p>}
    </form>
  );
}

export default BookingForm;
