import { useState } from "react";
import "./portfolio.css";

import profile from "./assets/profile.jpg";

export default function Portfolio() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  // INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // FORM SUBMIT
  const handleSubmit = (e) => {
    e.preventDefault();

    // CLEAR FORM ONLY
    setFormData({
      name: "",
      email: "",
      message: ""
    });
  };

  return (
    <div className="main">

      {/* HERO SECTION */}
      <div className="hero">

        <img
          src={profile}
          alt="profile"
          className="img"
        />

        <h1 className="name">
          Hi, I am Rahishree Shah!
        </h1>

        <p className="tagline">
          Frontend Developer | React Learner | Computer Engineering Student
        </p>

      </div>

      {/* ABOUT */}
      <div className="card">

        <h2>About Me</h2>

        <p>
          I am a passionate Computer Engineering student
          with an interest in web development and modern
          technologies. I enjoy building responsive and
          user-friendly websites using React and JavaScript.
        </p>

      </div>

      {/* HIRE ME */}
      <div className="card">

        <h2>Hire Me</h2>

        <p>📧 rahishreeshah497@gmail.com</p>

        <p>📞 +91 8320088963</p>

        <p>📍 Anand, Gujarat</p>

      </div>

      {/* CONTACT FORM */}
      <div className="card">

        <h2>Send Me A Message</h2>

        <form
          onSubmit={handleSubmit}
          className="form"
          noValidate
        >

          <input
            type="text"
            name="name"
            placeholder="Enter Your Name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="text"
            name="email"
            placeholder="Enter Your Email"
            value={formData.email}
            onChange={handleChange}
          />

          <textarea
            name="message"
            placeholder="Enter Message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
          />

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </div>
  );
}