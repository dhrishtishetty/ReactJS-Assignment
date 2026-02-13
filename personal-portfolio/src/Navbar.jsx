import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div>
      <Link class="navLink" to="/">About Me</Link> |
      <Link class="navLink" to="/skills"> Skills</Link> |
      <Link class="navLink" to="/projects"> Projects</Link> |
      <Link class="navLink" to="/contact"> Contact</Link>
    </div>
  );
}

export default Navbar;
