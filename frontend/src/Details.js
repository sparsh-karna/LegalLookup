import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import viewMoreIcon from './arrow_icon.png';
import downloadIcon from './download_icon.png';
import saveIcon from './save_icon.png';
import './Details.css';

const DetailPage = ({ title: propTitle, cases: propCases, user }) => {
  const [expandedItems, setExpandedItems] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();
  
  // Retrieve title and cases either from props or from location state
  const title = propTitle || location.state?.title || 'Default Title';
  const cases = propCases || location.state?.cases || [];

  useEffect(() => {
    if (!cases || cases.length === 0) {
      navigate('/archive'); // Redirect if no cases available
    }
  }, [cases, navigate]);

  const handleToggleExpand = (index) => {
    setExpandedItems((prevExpandedItems) => {
      if (prevExpandedItems.includes(index)) {
        return prevExpandedItems.filter((i) => i !== index); // Collapse if already expanded
      } else {
        return [...prevExpandedItems, index]; // Expand
      }
    });
  };

  const handleSave = async (caseId) => {
    if (!user) {
      alert('You need to be logged in to save cases.');
      return;
    }
    try {
      const response = await fetch('http://192.168.192.182:3300/save-case', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: user.email,
          id: caseId,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to save the case.');
      }

      const result = await response.json();
      alert('Case saved successfully.');
    } catch (error) {
      console.error('Error saving case:', error);
      alert('Error saving the case. Please try again later.');
    }
  };

  return (
    <div className="detail-page">
      <h1>{title}</h1>
      {cases.length > 0 ? (
        <div className="cases-list">
          <ul>
            {cases.map((caseItem, index) => (
              <li key={index} className="case-item1">
                <a href={caseItem.path} className="case-title">
                  <h3>{caseItem.title || `Case ${index + 1}`}</h3>
                </a>
                <p>{expandedItems.includes(index) ? caseItem.summary : caseItem.key_facts}</p>

                <div className="case-actions">
                  <a href={caseItem.downloadLink || '#'} className="action-link">
                    Download<img src={downloadIcon} alt="Download" /> 
                  </a>

                  <button className="action-button save-button" onClick={() => handleSave(caseItem.id)}>
                    Save<img src={saveIcon} alt="Save" /> 
                  </button>

                  <button onClick={() => handleToggleExpand(index)} className="action-button">
                    {expandedItems.includes(index) ? 'View Less' : 'View More'}<img src={viewMoreIcon} alt="View" /> 
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p>No cases found.</p>
      )}
    </div>
  );
};

export default DetailPage;