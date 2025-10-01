import React from 'react';
import './About.css'; // Assuming your CSS file is named About.css

// Import images
import arkitaAvatar from './arkita_icon.png';
import ishaanAvatar from './ishaan_icon.png';
import mohnishAvatar from './mohnish_icon.png';
import sparshAvatar from './sparsh_icon.png';
import sharvinAvatar from './sharvin_icon.png';
import roseAvatar from './rose_icon.png';

const ContactUs = () => {
  const contacts = [
    {
      name: "ARKITA BARUA",
      email: "arkita.barua2023@vitstudent.ac.in",
      avatar: arkitaAvatar,
      avatarColor: "#d8b4fe",
    },
    {
      name: "ISHAAN",
      email: "ishaanmilindsawant2023@vitstudent.ac.in",
      avatar: ishaanAvatar,
      avatarColor: "#f87171",
    },
    {
      name: "MOHNISH",
      email: "kodukulla.mohnish2023@vitstudent.ac.in",
      avatar: mohnishAvatar,
      avatarColor: "#60a5fa",
    },
    {
      name: "SPARSH KARNA",
      email: "sparsh.karna2023@vitstudent.ac.in",
      avatar: sparshAvatar,
      avatarColor: "#f59e0b",
    },
    {
      name: "SHARVIN",
      email: "sharvin.vikrant2023@vitstudent.ac.in",
      avatar: sharvinAvatar,
      avatarColor: "#34d399",
    },
    {
      name: "ROSE PRIYA PIUS",
      email: "rose.priya2023@vitstudent.ac.in",
      avatar: roseAvatar,
      avatarColor: "#fda4af",
    },
  ];

  return (
    <div className="contact-us">
      <h1>CONTACT US</h1>
      <div className="contact-list">
        {contacts.map((contact, index) => (
          <div key={index} className="contact-card">
            <div
              className="avatar-container"
              
            >
              <img src={contact.avatar} alt={`${contact.name} avatar`} className="avatar" />
            </div>
            <h3>{contact.name}</h3>
            <p>{contact.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactUs;
