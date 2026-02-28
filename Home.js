import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div style={styles.container}>
      <h1>Selamat Datang di Homepage 🎉</h1>
      <p>Kamu berhasil login.</p>
      <button onClick={handleLogout} style={styles.button}>
        Logout
      </button>
    </div>
  );
}

const styles = {
  container: { textAlign: "center", marginTop: "100px" },
  button: { padding: "10px", cursor: "pointer" }
};

export default Home;