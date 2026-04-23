import React from 'react';
import './Home.css';

/* ── EDIT EVERYTHING IN THIS SECTION ── */
const MY_DATA = {
  name: "Donthula Venkata Sai",
  phone: "+91 8977446367",
  personalEmail: "venkatasaidonthula@gmail.com",
  collegeEmail: "se23uari035@mahindrauniversity.edu.in",
profilePic: require('D:/Venkata Sai/Mahindra University/Subjects/Semester 6/Web Workshop/Assignment 4/portfolio/src/assets/Venkata Sai Passoprt size photo.jpg'),
  about: `I'm a B.Tech student specialising in Artificial Intelligence at Mahindra University,
          Hyderabad. I enjoy building real-world projects — from ML models to web apps and
          hardware prototypes. Outside of tech, I'm passionate about automobiles and music.`,
  researchInterests: [
    "Artificial Intelligence & Machine Learning",
    "Natural Language Processing",
    "Robotics & Embedded Systems",
    "Web Development"
  ],
  skills: [
    "Python", "Java", "JavaScript",
    "HTML & CSS", "SQL / DBMS",
    "OOP", "Naïve Bayes", "Word2Vec",
    "Arduino", "Git & GitHub"
  ],
  education: [
    {
      institution: "Mahindra University – École Centrale School of Engineering",
      degree: "B.Tech in Artificial Intelligence",
      duration: "Aug 2023 – May 2027",
      result: "CGPA: 5.5 / 10 (till 5th Sem)"
    },
    {
      institution: "Aga Khan Academy",
      degree: "Intermediate (IB Diploma)",
      duration: "June 2021 – May 2023",
      result: "Grade Points: 24 / 45"
    },
    {
      institution: "Sadhu Vaswani International School (CBSE), Hyderabad",
      degree: "10th Grade",
      duration: "Feb 2018 – May 2021",
      result: "83%"
    }
  ],
  extracurriculars: [
    "Football & Badminton",
    "Organic farming",
    "Donations & contributions to orphanages"
  ]
};
/* ─────────────────────────────────── */
 
function Home() {
  return (
    <div className="home">
 
      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-text">
          <p className="hero-greeting">Hello, I'm</p>
          <h1 className="hero-name">{MY_DATA.name}</h1>
          <p className="hero-tagline">AI  Student · Developer · Builder</p>
        </div>
        <div className="hero-avatar">
          {MY_DATA.profilePic
            ? <img src={MY_DATA.profilePic} alt="Profile" className="profile-img" />
            : <div className="profile-placeholder">{MY_DATA.name.charAt(0)}</div>
          }
        </div>
      </section>
 
      {/* ── ABOUT ME ── */}
      <section className="section">
        <h2 className="section-title"><span>01</span> About Me</h2>
        <p className="about-text">{MY_DATA.about}</p>
      </section>
 
      {/* ── EDUCATION ── */}
      <section className="section">
        <h2 className="section-title"><span>02</span> Education</h2>
        <div className="education-list">
          {MY_DATA.education.map((edu, i) => (
            <div key={i} className="edu-card">
              <div className="edu-top">
                <span className="edu-institution">{edu.institution}</span>
                <span className="edu-duration">{edu.duration}</span>
              </div>
              <span className="edu-degree">{edu.degree}</span>
              <span className="edu-result">{edu.result}</span>
            </div>
          ))}
        </div>
      </section>
 
      {/* ── RESEARCH INTERESTS ── */}
      <section className="section">
        <h2 className="section-title"><span>03</span> Research Interests</h2>
        <ul className="interest-list">
          {MY_DATA.researchInterests.map((interest, i) => (
            <li key={i} className="interest-item">
              <span className="interest-arrow">→</span> {interest}
            </li>
          ))}
        </ul>
      </section>
 
      {/* ── SKILLS ── */}
      <section className="section">
        <h2 className="section-title"><span>04</span> Skills</h2>
        <div className="skills-grid">
          {MY_DATA.skills.map((skill, i) => (
            <span key={i} className="skill-tag">{skill}</span>
          ))}
        </div>
      </section>
 
      {/* ── EXTRA-CURRICULARS ── */}
      <section className="section">
        <h2 className="section-title"><span>05</span> Extra-Curricular Activities</h2>
        <ul className="interest-list">
          {MY_DATA.extracurriculars.map((item, i) => (
            <li key={i} className="interest-item">
              <span className="interest-arrow">→</span> {item}
            </li>
          ))}
        </ul>
      </section>
 
      {/* ── CONTACT DETAILS ── */}
      <section className="section">
        <h2 className="section-title"><span>06</span> Contact Details</h2>
        <div className="details-grid">
          <div className="detail-card">
            <span className="detail-label">Name</span>
            <span className="detail-value">{MY_DATA.name}</span>
          </div>
          <div className="detail-card">
            <span className="detail-label">Phone</span>
            <span className="detail-value">{MY_DATA.phone || "—"}</span>
          </div>
          <div className="detail-card">
            <span className="detail-label">Personal Email</span>
            <span className="detail-value">{MY_DATA.personalEmail || "—"}</span>
          </div>
          <div className="detail-card">
            <span className="detail-label">College Email</span>
            <span className="detail-value">{MY_DATA.collegeEmail || "—"}</span>
          </div>
        </div>
      </section>
 
    </div>
  );
}
 
export default Home;
