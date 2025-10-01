import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import deleteIcon from './delete_icon.png';
import readMoreIcon from './arrow_icon.png';
import "./Mylib.css"; 

const MyLibrary = ({ user }) => {
  const navigate = useNavigate();
  const [cases, setCases] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [showSummary, setShowSummary] = useState({});

  const categories = [
    "Arbitration and Enforcement of Awards",
    "Banking and Finance Disputes",
    "Contract Disputes",
    "Corporate Governance Disputes",
    "Debt Recovery",
    "Insurance Disputes",
    "Intellectual Property Rights (IPR) Disputes",
    "Real Estate and Property Disputes",
    "Shipping and Maritime Disputes",
    "Trade and Commercial Fraud"
  ];

  const handleCategoryClick = async (category) => {
    setSelectedCategory(category);
    setLoading(true);

    try {
      const email = user.email;
      console.log(email);
      const response = await fetch('http://192.168.192.182:3300/get-saved-cases', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: email }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch cases');
      }

      const data = await response.json();
      const savedCases = data.savedCases;

      const filteredCases = savedCases.filter(savedCase => savedCase.category === category);
      console.log(filteredCases);
      setCases(filteredCases);
    } catch (error) {
      console.error("Error fetching cases", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleSummary = (caseId) => {
    setShowSummary((prev) => ({
      ...prev,
      [caseId]: !prev[caseId],
    }));
  };

  const handleDelete = async (caseId) => {
    const email = user.email;

    try {
      const response = await fetch('http://192.168.192.182:3300/delete-saved-case', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: email, id: caseId }),
      });

      if (!response.ok) {
        throw new Error('Failed to delete case');
      }

      const updatedCases = cases.filter(caseItem => caseItem.id !== caseId);
      setCases(updatedCases);
      console.log('Case removed successfully');
    } catch (error) {
      console.error("Error deleting case", error);
    }
  };

  return (
    <div className="library-container">
      <div className="sidebar">
        <ul>
          {categories.map((category) => (
            <li key={category}>
              <button
                onClick={() => handleCategoryClick(category)}
                className={selectedCategory === category ? 'active' : ''}
              >
                {category}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="main-content">
        {loading ? (
          <p>Loading cases...</p>
        ) : (
          cases.length > 0 ? (
            cases.map((caseItem) => (
              <div key={caseItem.id} className="case-item">
                <h2>{caseItem.title}</h2>
                <p>{showSummary[caseItem.id] ? caseItem.summary : caseItem.key_facts}</p>
                <div className="buttons-container">
                  <button onClick={() => toggleSummary(caseItem.id)}>
                    <span className="button-text">{showSummary[caseItem.id] ? "READ LESS" : "READ MORE"}</span>
                    <img src={readMoreIcon} alt="Save Icon" className="icon" />
                  </button>
                  <button onClick={() => handleDelete(caseItem.id)} className="delete-button">
                    <span className="button-text">DELETE</span>
                    <img src={deleteIcon} alt="Save Icon" className="icon" />
                  </button>
                </div>
                <hr className='horizontal-line'/>
              </div>
            ))
          ) : (
            <p>No cases found for this category.</p>
          )
        )}
      </div>
    </div>
  );
};

export default MyLibrary;