
import React, { useState, useEffect } from "react";
const ProductDisplay = () => (
  <section>
    <form action="http://localhost:8080/create-stripe-hosted-checkout-session" method="POST">
      <input type="number" name="amount" placeholder="Enter amount" required />

      <button type="submit">
        Checkout
      </button>
    </form>
  </section>
);

const Message = ({ message }) => (
  <section>
    <p>{message}</p>
  </section>
);




export default function StripeHostedForm() {
    const [message, setMessage] = useState("");
    useEffect(() => {
    // Check to see if this is a redirect back from Checkout
    const query = new URLSearchParams(window.location.search);

    if (query.get("complete")) {
      setMessage("Order placed! You will receive an email confirmation.");
    }

    if (query.get("canceled")) {
      setMessage(
        "Order canceled -- continue to shop around and checkout when you're ready."
      );
    }
  }, []);

  return message ? (
    <Message message={message} />
  ) : (
    <ProductDisplay />
  );
}