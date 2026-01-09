import React, { useCallback, useState, useEffect } from "react";
import {loadStripe} from '@stripe/stripe-js';
import {
  EmbeddedCheckoutProvider,
  EmbeddedCheckout
} from '@stripe/react-stripe-js';
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate
} from "react-router-dom";

// Make sure to call `loadStripe` outside of a component’s render to avoid
// recreating the `Stripe` object on every render.
// This is your test publishable API key.
const stripePromise = loadStripe("pk_test_51SaxZ0DqkmgLtimVj8Vsz4Or9N8eA4mW97flCTWS5SlYwXBAoiVL91qNaLw0WtiIeVUtCH7mcIZAA19olVkSZQCs00Rs0sJzrG");

const EmbeddedCheckoutForm = () => {
  const fetchClientSecret = useCallback(async () => {
    // Create a Checkout Session — fetch can either return plain text or JSON.
    const res = await fetch("http://localhost:8080/create-embedded-checkout-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ merchantReference: "merchantref", amount: 1000 }),
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const contentType = res.headers.get("content-type") || "";
    console.log("fetch response content-type:", contentType);

    if (contentType.includes("application/json")) {
      const json = await res.json();
      console.log("client secret json:", json);
      if (json.client_secret) return json.client_secret.trim();
      if (json.clientSecret) return json.clientSecret.trim();
      // If your server returns { client_secret: '...' } this will handle it.
      throw new Error("JSON response did not contain a client_secret field.");
    }

    // Fallback: treat it as plain text
    const text = await res.text();
    console.log("client secret text:", text);
    return text.trim();
  }, []);

  const options = {fetchClientSecret};

  return (
    <div id="checkout">
      <EmbeddedCheckoutProvider
        stripe={stripePromise}
        options={options}
      >
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </div>
  )
}

const Return = () => {
  const [status, setStatus] = useState(null);
  const [customerEmail, setCustomerEmail] = useState('');

  useEffect(() => {
    const queryString = window.location.search;
    const urlParams = new URLSearchParams(queryString);
    const sessionId = urlParams.get('session_id');

    fetch(`http://localhost:8080/session-status?session_id=${sessionId}`)
      .then((res) => res.json())
      .then((data) => {
        console.log("session status data:", data);
        setStatus(data.status);
        setCustomerEmail(data.customer_email);
      });
  }, []);

  if (status === 'open') {
    return (
      <Navigate to="/checkout" />
    )
  }

  if (status === 'complete') {
    return (
      <section id="success">
        <p>
          We appreciate your business! A confirmation email will be sent to {customerEmail}.

          If you have any questions, please email <a href="mailto:orders@example.com">orders@example.com</a>.
        </p>
      </section>
    )
  }

  return null;
}

export { EmbeddedCheckoutForm, Return };