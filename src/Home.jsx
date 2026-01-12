import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Stripe Payment Methods</h2>

        <button
          style={styles.button}
          onClick={() => navigate("/checkoutSessions")}
        >
          Checkout session with Custom flow
        </button>

        <button
          style={styles.button}
          onClick={() => navigate("/paymentIntents")}
        >
          Payment Intents with Embedded form
        </button>

        <button
          style={styles.button}
          onClick={() => navigate("/stripeHosted")}
        >
          Stripe Hosted Checkout Page
        </button>

<button
          style={styles.button}
          onClick={() => navigate("/embedded")}
        >
          Embedded Checkout Page
        </button>

      </div>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#242424",
  },
  card: {
    backgroundColor: "#242424",
    padding: "2rem 3rem",
    borderRadius: "8px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    textAlign: "center",
    minWidth: "300px",
  },
  heading: {
    marginBottom: "1.5rem",
  },
  button: {
    display: "block",
    width: "100%",
    padding: "0.75rem",
    marginBottom: "1rem",
    fontSize: "1rem",
    cursor: "pointer",
  },
};

export default Home;
