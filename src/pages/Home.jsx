import React from "react";
import "./Home.css";
function Home() {
  return (
    <div className="home">
      <div className="hero">
        <div className="hero-text">
          <h1>You Can Work Anywhere</h1>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aut nobis
            suscipit quia aliquid quaerat, repellat cum,
            asperiores at sequi voluptatum ipsum eos. Blanditiis, quis corporis!
          </p>
          <button>Get Started</button>
        </div>

        <div className="hero-image">
          <img
            src="https://www.yulanto.com/assets/img/webdesign-startup/produc-2.png"
            alt="img"
          />
        </div>
      </div>
    </div>
  );
}
export default Home;
