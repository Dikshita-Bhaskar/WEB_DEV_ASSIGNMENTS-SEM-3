//Food App

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h2>Home</h2>
      <p>Welcome to our Food Menu App.</p>
    </div>
  );
}

function Pizza() {
  return (
    <div>
      <h2>Pizza</h2>
      <p>Cheesy pizza with fresh toppings.</p>
    </div>
  );
}

function Burger() {
  return (
    <div>
      <h2>Burger</h2>
      <p>Delicious burger with crispy fries.</p>
    </div>
  );
}

function Drinks() {
  return (
    <div>
      <h2>Drinks</h2>
      <p>Fresh juices and cold drinks available.</p>
    </div>
  );
}

function Que_3() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home </Link> |{" "}
        <Link to="/pizza">Pizza </Link> |{" "}
        <Link to="/burger">Burger </Link> |{" "}
        <Link to="/drinks">Drinks </Link>
      </nav>

      <hr />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pizza" element={<Pizza />} />
        <Route path="/burger" element={<Burger />} />
        <Route path="/drinks" element={<Drinks />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Que_3;