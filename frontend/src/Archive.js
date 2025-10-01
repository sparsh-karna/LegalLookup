import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Archive.css';
import arbitrationIcon from './archive-icon/arbitration_and_enf_icon.png';
import bankingIcon from './archive-icon/banking_finance_icon.png';
import contractIcon from './archive-icon/contract_dis_icon.png';
import corporateIcon from './archive-icon/corporate_governance_icon.png';
import debtIcon from './archive-icon/debt_icon.png';
import insuranceIcon from './archive-icon/insurance_icon.png';
import iprIcon from './archive-icon/ipr_icon.png';
import realestateIcon from './archive-icon/realestate_icon.png';
import shippingIcon from './archive-icon/shipping_icon.png';
import tradeIcon from './archive-icon/trade_icon.png';

const Archive = () => {
  const navigate = useNavigate();
  const archives = [
    { id: 1, title: "Arbitration and Enforcement of Awards", icon: arbitrationIcon },
    { id: 2, title: "Banking and Finance Disputes", icon: bankingIcon },
    { id: 3, title: "Contract Disputes", icon: contractIcon },
    { id: 4, title: "Corporate Governance Disputes", icon: corporateIcon },
    { id: 5, title: "Debt Recovery", icon: debtIcon },
    { id: 6, title: "Insurance Disputes", icon: insuranceIcon },
    { id: 7, title: "Intellectual Property Rights (IPR) Disputes", icon: iprIcon },
    { id: 8, title: "Real Estate and Property Disputes", icon: realestateIcon },
    { id: 9, title: "Shipping and Maritime Disputes", icon: shippingIcon },
    { id: 10, title: "Trade and Commercial Fraud", icon: tradeIcon },
  ];

  const handleReadMore = (archive) => {
    navigate(`/detail/${archive.title}`, { state: { title: archive.title, cases: [archive.id] } });
  };

  return (
    <div className="archive">
      <h1>ARCHIVE</h1>
      <div className="archive-list">
        {archives.map((archive, index) => (
          <div key={archive.id} className={`archive-card ${index === archives.length - 1 ? 'last-card' : ''}`}>
            <div className="archive-icon">
              <img src={archive.icon} alt={`${archive.title} icon`} />
            </div>
            <div className="archive-content">
              <h3>{archive.title}</h3>
              <button onClick={() => handleReadMore(archive)}>READ MORE ➤</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Archive;