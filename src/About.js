import React, { useContext } from "react";
import { NameContext } from "./NameContext";
import { Link } from "react-router-dom";

function About() {
  const { name } = useContext(NameContext);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>About Page</h1>
      <p>Hello, <b>{name}</b>! This is the About page.</p>
      <Link to="/">Go back Home</Link>
    </div>
  );
}

export default About;
