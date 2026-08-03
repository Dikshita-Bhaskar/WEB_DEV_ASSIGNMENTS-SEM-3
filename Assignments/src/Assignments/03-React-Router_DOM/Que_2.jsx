// Portfolio page

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h2>Home</h2>
      <p>Welcome to my portfolio.</p>
    </div>
  );
}

function Projects() {
  return (
    <div>
      <h2>Projects</h2>
      <p>Here are my projects.</p>
    </div>
  );
}

function Resume() {
  return (
    <div>
      <h2>Resume</h2>
      <p>My resume details are shown here.</p>
    </div>
  );
}

function Que_2() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/projects">Projects</Link> |{" "}
        <Link to="/resume">Resume</Link>
      </nav>

      <hr />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/resume" element={<Resume />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Que_2;