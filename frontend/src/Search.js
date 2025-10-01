import React, { useEffect, useState, useRef, useCallback } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useLocation, useNavigate } from 'react-router-dom';
import searchIcon from './search-icon.png'; // Assuming search icon is in the same location as in Home page
import logo from './logo_brown_no_bg.png';

// Importing icons for Download, Save, View More/Less
import downloadIcon from './download_icon.png';
import saveIcon from './save_icon.png';
import viewMoreIcon from './arrow_icon.png';
import viewLessIcon from './arrow_icon.png';
import loading from './loading.gif';
import './Search.css';

function SearchResults({ user }) {
  const [query, setQuery] = useState('');
  const [markdownContent, setMarkdownContent] = useState('');
  const [displayedText, setDisplayedText] = useState('');
  const [fetchedData, setFetchedData] = useState([]);
  const [downloadData, setDownloadData] = useState([]);
  const [expandedItems, setExpandedItems] = useState([]);
  const [showAllItems, setShowAllItems] = useState(false); // New state to track whether to show all items or only 5
  const typingSpeed = 0.5;
  const hasRunEffect = useRef(false);

  const location = useLocation();
  const navigate = useNavigate();
  const searchQuery = new URLSearchParams(location.search).get('query');

  // Search functionality similar to Home.js
  const handleSearch = useCallback(() => {
    if (query.trim()) {
      navigate(`/search?query=${encodeURIComponent(query)}`);
    }
  }, [query, navigate]); // Dependencies of handleSearch

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  }

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Enter') {
        handleSearch();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleSearch]);

  useEffect(() => {
    setQuery(searchQuery || ''); // Initialize query from URL

    if (fetchedData.length > 0 && searchQuery) {
      let caseList = [];
      for (let i = 0; i < fetchedData.length; i++) {
        caseList.push(fetchedData[i].id);
      }

      fetch('http://192.168.192.182:3300/predictive-analysis', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: searchQuery,
          cases: caseList,
        }),
      })
        .then((response) => response.json())
        .then((text) => {
          console.log(text);
          setMarkdownContent(text.analysis);
          if (!hasRunEffect.current) {
            hasRunEffect.current = true;
            typewriterEffect(text.analysis);
          }
        })
        .catch((error) => console.error('Error fetching Markdown file:', error));
    }
  }, [fetchedData, searchQuery]);

  useEffect(() => {
    console.log('MarkdownContent updated:', markdownContent);
  }, [markdownContent]);

  useEffect(() => {
    if (searchQuery) {
      fetch('http://192.168.192.182:3300/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ input: searchQuery }),
      })
        .then((response) => response.json())
        .then((data) => {
          console.log('Fetched Data:', data); // Debugging log
          setFetchedData(data);
          return Promise.all(data.map((item) => fetchDownloadLink(item.path)));
        })
        .then((downloadLinks) => {
          setDownloadData(downloadLinks);
        })
        .catch((error) => {
          console.error('Error:', error);
        });
    }
  }, [searchQuery]);

  const fetchDownloadLink = (path) => {
    return fetch('http://192.168.192.182:3300/download', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ link: path }),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log('Download Link:', data.downloadLink);
        return data.downloadLink;
      })
      .catch((error) => {
        console.error('Error fetching download link:', error);
        return null;
      });
  };

  const typewriterEffect = (text) => {
    let index = 0;
    setDisplayedText('');

    const interval = setInterval(() => {
      setDisplayedText((prevText) => prevText + text[index]);
      index += 1;
      if (index >= text.length) {
        clearInterval(interval);
      }
    }, typingSpeed);
  };

  const handleViewMoreClick = (index) => {
    setExpandedItems((prevExpandedItems) => {
      if (prevExpandedItems.includes(index)) {
        return prevExpandedItems.filter((i) => i !== index); // Collapse if already expanded
      } else {
        return [...prevExpandedItems, index]; // Expand
      }
    });
  };

  const handleSave = async (path) => {
    if (!user) {
      alert('You need to be logged in to save items.');
      return;
    }
    console.log('User:', user);
    console.log('Path:', path);
    try {
      const response = await fetch('http://192.168.192.182:3300/save-case', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: user.email,
          id: path, // Ensure you are sending the correct identifier
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to save the item.');
      }

      const result = await response.json();
      console.log('Save result:', result);
      alert('Item saved successfully.');
    } catch (error) {
      console.error('Error saving item:', error);
      alert('Error saving the item. Please try again later.');
    }
  };

  // Limit the display to 5 items initially, show more if 'showAllItems' is true
  const subheadings = fetchedData.length > 0 && downloadData.length === fetchedData.length ? [
    ...fetchedData.map((item, index) => ({
      title: item.title,
      link: item.path,
      description: item.key_facts,
      downloadUrl: downloadData[index],
      summary: item.summary,
      id: item.id // Ensure the id property exists
    }))
  ] : [];

  const displayedSubheadings = showAllItems ? subheadings : subheadings.slice(0, 5); // Show first 5 or all items

  return (
    <div className="search-results">
      <div className='seach-logo'>
        {/* <p>Legal Lookup</p>
        <img src={logo} alt="Legal Lookup Logo" /> */}
      </div>
      {/* Add Search Bar similar to Home */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Search"
          className="search-box"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className="search-button1" onClick={handleSearch}>
          <img src={searchIcon} alt="search-icon" />
        </button>
      </div>

      <div className="content-container">
          <div className="markdown-column">
          {displayedText ? (
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {displayedText}
            </ReactMarkdown>
          ) : (
            <img className='loading' src={loading} alt='Loading'/>
          )}
        </div>
        <div className="subheadings-column">
          {displayedSubheadings.map((item, index) => (
            <div key={index} className="subheading-item">
              <a href={item.link} target='_blank' className="subheading-link">
                <h2>{item.title}</h2>
              </a>
              <p>{expandedItems.includes(index) ? item.summary : item.description}</p>
              <div className="download-container">
                {/* Download button with icon */}
                <a href={item.downloadUrl} download className="download-button">
                  <span className='text'>Download Pdf</span>
                  <img src={downloadIcon} alt="Download Icon" className="icon" />
                </a>

                {/* Save button with icon */}
                {user && (
                  <button onClick={() => handleSave(item.id)} className="save-opt">
                    <span className='text'>Save</span>
                    <img src={saveIcon} alt="Save Icon" className="icon" />
                  </button>
                )}

                {/* View More/View Less button with icon */}
                <button onClick={() => handleViewMoreClick(index)} className="view-more-button">
                  <span className='text'>{expandedItems.includes(index) ? 'View Less' : 'View More'}</span>
                  <img 
                    src={expandedItems.includes(index) ? viewLessIcon : viewMoreIcon} 
                    alt={expandedItems.includes(index) ? "View Less Icon" : "View More Icon"} 
                    className="icon" 
                  />
                </button>
              </div>
            </div>
          ))}

          {/* 'Read More' or 'Read Less' button */}
          {subheadings.length > 5 && (
            <div className="read-more-container">
              <button onClick={() => setShowAllItems((prev) => !prev)} className="read-more-button">
                {showAllItems ? 'Read Less' : 'Read More'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SearchResults;
