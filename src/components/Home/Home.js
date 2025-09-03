import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { auth } from "../../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import "./Home.module.css";

const Home = () => {
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUserName(user.displayName || user.email);
      } else {
        setUserName("");
      }
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = () => {
    signOut(auth);
  };

  return (
    <div className="home-container">
      <div className="home-header">
        <h1>
          {userName ? (
            <>Welcome, {userName}! 🎉</>
          ) : (
            <>Please login to access your account</>
          )}
        </h1>
      </div>

      <div className="home-actions">
        {userName ? (
          <button onClick={handleLogout}>Logout</button>
        ) : (
          <Link to="/login" className="login-link">
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Home;
