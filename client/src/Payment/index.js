import React, { useState } from "react";
 // Import CSS file
import './PaymentForm.css'
const PaymentForm = () => {
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!vehicleNumber || !amount || !paymentMethod) {
      setPaymentStatus("⚠️ Please fill out all fields.");
      return;
    }

    // Example: send payment data to backend
    // fetch("/payment", { method: "POST", body: JSON.stringify({ vehicleNumber, amount, paymentMethod }) })

    setPaymentStatus("✅ Payment processed successfully!");
  };

  return (
    <div className="payment-container">
      <h2>Toll Payment</h2>

      <form className="paymentForm" onSubmit={handleSubmit}>
        <label htmlFor="vehicleNumber">Vehicle Name:</label>
        <input
          type="text"
          id="vehicleNumber"
          value={vehicleNumber}
          onChange={(e) => setVehicleNumber(e.target.value)}
          required
        />

        <label htmlFor="amount">Amount (Taka):</label>
        <input
          type="number"
          id="amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="1"
          required
        />

        <label htmlFor="paymentMethod">Select Payment Method:</label>
        <select
          id="paymentMethod"
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
          required
        >
          <option value="">--Select--</option>
          <option value="bkash">Bkash</option>
          <option value="nagad">Nagad</option>
          <option value="islamic-bank">Islamic Bank</option>
          <option value="creditcard">Credit Card</option>
          <option value="cash">Cash on Toll</option>
        </select>

        <button type="submit">Proceed to Pay</button>
      </form>

      <div id="paymentStatus">{paymentStatus}</div>
    </div>
  );
};

export default PaymentForm;
