import React, { useContext } from "react";
import { NameContext } from "./NameContext";
import { Link } from "react-router-dom";

function Home() {
  const { name, setName } = useContext(NameContext);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Home Page</h1>
      <p>Current Name: {name}</p>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"/>
      <br /><br />
      <Link to="/about">Go to About Page</Link>
    </div>
  );
}

export default Home;
