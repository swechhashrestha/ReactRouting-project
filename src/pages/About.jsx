import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-page">

      <section className="our-story">
        <h1>Our Story</h1>
        <p>
          Make learning and teaching more effective with active
          <br />
          participation and student collaboration
        </p>
      </section>

      <section className="background-section">
        <div className="background-content">
          <h2>Background</h2>
          <p>
            Sipalaya empowers professionals and students in the tech industry
            with tailored, top-notch training programs. Our expert instructors,
            with extensive industry experience, provide personalized support.
            Offering interactive, hands-on courses covering the latest
            technologies, we've helped countless individuals elevate their
            careers. Join us to achieve your goals confidently.
          </p>
        </div>
      </section>

    </div>
  );
}

export default About;

