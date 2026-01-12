import React, { useState, useEffect, useMemo } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import {
  BrowserRouter as Router,
  Routes,
  Route
} from 'react-router-dom';

import CheckoutSessionsForm from "./CheckoutSessionsForm";
import StripeHostedForm from "./StripeHostedForm";
import {EmbeddedCheckoutForm} from "./EmbeddedCheckoutForm";
import {Return} from "./EmbeddedCheckoutForm";
import CheckoutForm2 from './PaymentIntentsCheckoutForm';
import Complete from './Complete';
import {
  CheckoutProvider
} from '@stripe/react-stripe-js/checkout';
import "./App.css";
import Home from "./Home";
import { Navigate } from "react-router-dom";

<Route path="/" element={<Navigate to="/home" />} />


// Make sure to call loadStripe outside of a component’s render to avoid
// recreating the Stripe object on every render.
// This is your test publishable API key.
const stripePromise = loadStripe("pk_test_51SaxZ0DqkmgLtimVj8Vsz4Or9N8eA4mW97flCTWS5SlYwXBAoiVL91qNaLw0WtiIeVUtCH7mcIZAA19olVkSZQCs00Rs0sJzrG");

export default function App() {
  const [clientSecret, setClientSecret] = useState("");

  useEffect(() => {
    // Create PaymentIntent as soon as the page loads
    fetch("http://localhost:8080/create-payment-intent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ merchantReference: "merchantref", amount: 1000 }),
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text(); // parse text/plain response
      })
      .then((clientSecretText) => {
        const clientSecret = clientSecretText.trim();
        console.log("client secret:", clientSecret);
        setClientSecret(clientSecret);
      });
  }, []);

  const promise = useMemo(() => {
      return fetch('http://localhost:8080/create-custom-checkout-session', {
        method: 'POST',
         headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ merchantReference: "merchantref", amount: 1000 }),
      })
        .then((res) => res.json())
        .then((data) => data.clientSecret);
    }, []);

  const appearance = {
    theme: 'stripe',
  };
  // Enable the skeleton loader UI for optimal loading.
  const loader = 'auto';

  return (
    <Router>
      <div className="App">
        {clientSecret && (
          <Elements options={{clientSecret, appearance, loader}} stripe={stripePromise}>
            <Routes>
              <Route path="/checkoutSessions" element={<CheckoutSessionsForm />} />
              <Route path="/stripeHosted" element={<StripeHostedForm />} />
              {/* <Route path="/complete" element={<CompletePage />} /> */}
              <Route path="/embedded" element={<EmbeddedCheckoutForm />} />
              <Route path="/return" element={<Return />} />

            </Routes>

            <CheckoutProvider
          stripe={stripePromise}
          options={{
            clientSecret: promise,
            elementsOptions: {appearance},
          }}
        >
          <Routes>
            <Route path="/paymentIntents" element={<CheckoutForm2 />} />
            <Route path="/complete" element={<Complete />} />
            <Route path="/home" element={<Home/ >}/>
            <Route path="/" element={<Navigate to="/home" />} />
          </Routes>
        </CheckoutProvider>
          </Elements>
        )}
      </div>
    </Router>
  );
}