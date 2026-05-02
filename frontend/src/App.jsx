import { useState } from "react";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Dashboard from "./Dashboard";

function App() {
  const [userLoggedIn, setUserLoggedIn] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  if (userLoggedIn) return <Dashboard />;

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "5%" }}>
      {showSignup ? (
        <Signup onSignup={() => setShowSignup(false)} />
      ) : (
        <Login onLogin={() => setUserLoggedIn(true)} />
      )}

      <div style={{ marginLeft: "1rem", textAlign: "center" }}>
        {showSignup ? (
          <>
            <p>Already have an account?</p>
            <button onClick={() => setShowSignup(false)}>Go to Login</button>
          </>
        ) : (
          <>
            <p>Don't have an account?</p>
            <button onClick={() => setShowSignup(true)}>Sign Up</button>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
