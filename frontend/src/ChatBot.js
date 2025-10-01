import React, { useState } from 'react';
import ChatModal from './ChatModal'; // Import the ChatModal component
import './ChatBot.css'; // Import the existing CSS

const ChatBot = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const toggleModal = () => setIsModalOpen(!isModalOpen);

    return (
        <div className="chatbot-container">
            {!isModalOpen && (
                <button className="chatbot-button" onClick={toggleModal}>
                    Chat With Us
                </button>
            )}
            {isModalOpen && <ChatModal isOpen={isModalOpen} onClose={toggleModal} />}
        </div>
    );
};

export default ChatBot;
