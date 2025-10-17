import { render, screen, fireEvent } from "@testing-library/react";
import BookingForm from "./components/BookingForm";




test("renders the booking form correctly", () => {
  render(<BookingForm />);

  // Check if form elements are present
  const nameInput = screen.getByLabelText(/Full Name/i);
  const dateInput = screen.getByLabelText(/Date/i);
  const timeSelect = screen.getByLabelText(/Time/i);
  const guestsInput = screen.getByLabelText(/Number of Guests/i);
  const submitButton = screen.getByRole("button", { name: /Book Table/i });

  expect(nameInput).toBeInTheDocument();
  expect(dateInput).toBeInTheDocument();
  expect(timeSelect).toBeInTheDocument();
  expect(guestsInput).toBeInTheDocument();
  expect(submitButton).toBeInTheDocument();
});

test("shows error when form is submitted empty", () => {
  render(<BookingForm />);

  const submitButton = screen.getByRole("button", { name: /Book Table/i });
  fireEvent.click(submitButton);

  const errorMessage = screen.getByRole("alert");
  expect(errorMessage).toHaveTextContent(/Please fill all fields correctly/i);
});
