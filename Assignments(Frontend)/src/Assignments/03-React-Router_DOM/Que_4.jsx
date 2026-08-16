//Company website

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h2>Home</h2>
      <p>Welcome to our company website.</p>
    </div>
  );
}

function AboutUs() {
  return (
    <div>
      <h2>About Us</h2>
      <p>We provide quality services to our customers.</p>
    </div>
  );
}

function ContactUs() {
  return (
    <div>
      <h2>Contact Us</h2>
      <p>Name: Dikshita Bhaskar</p>
      <p>Email: dikshita@gmail.com</p>
      <p>Phone: 0000000000</p>
    </div>
  );
}

function Que_4() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/about">About Us</Link> |{" "}
        <Link to="/contact">Contact Us</Link>
      </nav>

      <hr />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Que_4;