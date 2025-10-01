import React from 'react';

const ChatModal = ({ isOpen, onClose }) => {
    if (!isOpen) {
        return null;
    }

    return (
        <div style={{ 
            display: 'flex', 
            justifyContent: 'flex-end', 
            alignItems: 'flex-start', 
            position: 'relative', 
            width: '800px', 
            maxWidth: '100%', 
            margin: '0 auto', 
            padding: '20px', 
            border: '1px solid #ccc', 
            backgroundColor: '#f9f9f9' 
        }}>
            <button 
                onClick={onClose} 
                style={{
                    position: 'absolute', 
                    top: '10px', 
                    right: '10px', 
                    zIndex: 10, 
                    padding: '15px', 
                    background: 'transparent', 
                    color: 'black', 
                    border: 'none', 
                    fontSize: '24px', 
                    cursor: 'pointer',
                    lineHeight: '1',    
                }}
            >
                &times;
            </button>
            <iframe 
                src="https://gpt4o.so/tools/i/indian-law-2OToA6qzaB" 
                width="800" 
                height="500" 
                style={{ 
                    maxWidth: "100%", 
                    flexShrink: 0 
                }} 
            />
        </div>
    );
}

export default ChatModal;
