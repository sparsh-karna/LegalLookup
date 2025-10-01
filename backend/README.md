# SIHH Backend - Legal Research API Server

A comprehensive Node.js and Python-powered backend service for the legal research platform, featuring AI-driven search capabilities, document analysis, and case management through OpenSearch and MongoDB integration.

## 🏗️ Architecture Overview

This backend serves as the core intelligence layer for the legal research platform, combining:
- **Node.js Express Server**: RESTful API endpoints and business logic
- **Python Scripts**: AI-powered legal document search and vectorization
- **OpenSearch**: High-performance legal document indexing and retrieval
- **MongoDB**: User management and session storage
- **Google Gemini AI**: Predictive legal analysis and case recommendations

## ✨ Features

### Core API Services
- **Intelligent Legal Search**: AI-powered search across indexed legal documents
- **Case Retrieval**: Advanced filtering and categorization of legal cases
- **Predictive Analysis**: AI-generated legal insights and case outcome predictions
- **Document Management**: PDF download and document handling
- **User Authentication**: Secure user registration and session management

### AI & Search Capabilities
- **Hybrid Search**: Combines semantic and keyword-based search
- **Vector Embeddings**: Advanced document similarity matching
- **Legal Categorization**: Automatic classification into legal domains
- **Case Precedent Analysis**: Historical case analysis and pattern recognition

### Data Management
- **OpenSearch Integration**: Full-text search and document indexing
- **MongoDB**: User profiles, saved searches, and preferences
- **Legal Case Database**: Comprehensive Indian legal case repository
- **Metadata Management**: Rich document metadata and categorization

## 🛠️ Technology Stack

### Backend Framework
- **Node.js**: Runtime environment
- **Express.js**: Web application framework
- **Python**: AI/ML processing and search algorithms

### Databases & Search
- **OpenSearch**: Document search and indexing
- **MongoDB**: User data and session management
- **Mongoose**: MongoDB object modeling

### AI & ML
- **Google Generative AI (Gemini)**: Legal analysis and predictions
- **Custom Vectorization**: Legal document embedding
- **PyTorch**: Machine learning computations

### APIs & Services
- **Google APIs**: Document services integration
- **CORS**: Cross-origin resource sharing
- **Body Parser**: Request parsing middleware

## 📁 Project Structure

```
backend/
├── app.js                  # Main Express server
├── package.json           # Node.js dependencies
├── connection.js          # OpenSearch client configuration
├── login.js               # MongoDB user schema
├── categorization.js      # Legal case categorization logic
├── legal_search.py        # Python search engine
├── embedding.py           # Document vectorization
├── summarization.py       # Document summarization
├── metadata.py           # Metadata extraction
├── myEnv/                # Python virtual environment
├── analysis/             # Generated analysis files
└── documents_summary.json # Document metadata cache
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v14 or higher)
- **Python** (v3.8 or higher)
- **OpenSearch** cluster (v2.x)
- **MongoDB** database
- **Google Gemini API** key

### Installation

1. **Clone and navigate to backend**
   ```bash
   cd sihh/backend
   ```

2. **Install Node.js dependencies**
   ```bash
   npm install
   ```

3. **Set up Python virtual environment**
   ```bash
   python -m venv myEnv
   source myEnv/bin/activate  # On macOS/Linux
   # myEnv\Scripts\activate   # On Windows
   ```

4. **Install Python dependencies**
   ```bash
   pip install opensearch-py torch numpy sentence-transformers
   ```

5. **Configure services**
   - Update OpenSearch credentials in `connection.js` and `app.js`
   - Set MongoDB connection string in `login.js`
   - Add Google Gemini API key in `app.js`

6. **Start the server**
   ```bash
   node app.js
   ```
   
   Server will start on `http://localhost:3300`

## 🔧 Configuration

### OpenSearch Setup
```javascript
const client = new Client({
    node: 'https://localhost:9200',
    auth: {
        username: 'admin',
        password: 'your-password'
    },
    ssl: {
        rejectUnauthorized: false
    }
});
```

### MongoDB Configuration
```javascript
mongoose.connect('mongodb+srv://username:password@cluster.mongodb.net/Legal_Lookup');
```

### Environment Variables
Create a `.env` file with:
```env
GEMINI_API_KEY=your-google-gemini-api-key
OPENSEARCH_HOST=localhost:9200
OPENSEARCH_USERNAME=admin
OPENSEARCH_PASSWORD=your-password
MONGODB_URI=your-mongodb-connection-string
```

## 📡 API Endpoints

### Search Operations
- **POST** `/search`
  - Intelligent legal case search
  - Requires: `{ "input": "legal query (min 15 words)" }`
  - Returns: Array of relevant legal cases with summaries

### Document Management
- **POST** `/download`
  - Generate downloadable PDF links
  - Requires: `{ "link": "google-drive-link" }`
  - Returns: Direct download URL

### AI Analysis
- **POST** `/predictive-analysis`
  - Generate AI-powered legal analysis
  - Requires: `{ "query": "legal question", "cases": ["case-ids"] }`
  - Returns: Markdown-formatted legal analysis

### Archive & Categories
- **GET** `/archive`
  - Retrieve categorized legal cases
  - Returns: Cases organized by legal domains

### User Management
- **POST** `/login`
  - User authentication
- **POST** `/register`
  - New user registration
- **GET** `/profile/:userId`
  - User profile retrieval

## 🎯 Core Features

### Intelligent Search Engine
```python
# legal_search.py
def hybrid_search(query):
    # Generate query embedding
    query_embedding = vectorize.word_vectorize(query)
    
    # Combine semantic and keyword search
    search_body = {
        "query": {
            "bool": {
                "should": [
                    {"knn": {"legal_vector": {"vector": query_embedding}}},
                    {"multi_match": {"query": query, "fields": ["title", "summary"]}}
                ]
            }
        }
    }
```

### AI-Powered Analysis
```javascript
async function analyse(query, cases) {
    const prompt = `Analyze the query: ${query} with respect to these cases...`;
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent([prompt]);
    return result.response.text();
}
```

### Legal Case Categorization
The system automatically categorizes cases into:
- Arbitration and Enforcement of Awards
- Contract Disputes  
- Real Estate and Property Disputes
- Debt Recovery
- Shipping and Maritime Disputes
- Trade and Commercial Fraud
- Insurance Disputes
- Banking and Finance Disputes
- Intellectual Property Rights (IPR) Disputes
- Corporate Governance

## 🔍 Search Algorithm

The backend employs a sophisticated hybrid search approach:

1. **Query Processing**: Input validation and preprocessing
2. **Vectorization**: Convert legal queries to semantic embeddings
3. **Hybrid Matching**: Combine vector similarity with keyword matching
4. **Relevance Scoring**: Advanced scoring based on legal context
5. **Result Ranking**: Priority-based result ordering
6. **Case Enrichment**: Add metadata, summaries, and precedent information

## 📊 Data Models

### Legal Case Schema
```javascript
{
  id: String,
  title: String,
  summary: String,
  key_facts: [String],
  laws_precedents: [String],
  legal_arguments: [String],
  judgment: String,
  path_to_pdf: String,
  category: String,
  vector_embedding: [Number]
}
```

### User Schema
```javascript
{
  name: String,
  email: String,
  password: String,
  saved: [String]  // Array of saved case IDs
}
```

## 🚦 Error Handling

The API includes comprehensive error handling:
- Input validation (minimum query length)
- Service availability checks
- Graceful degradation for AI services
- Detailed error logging and reporting

## 📈 Performance Optimization

- **Async Processing**: Non-blocking operations
- **Connection Pooling**: Efficient database connections  
- **Caching**: Metadata and frequently accessed documents
- **Batch Processing**: Bulk operations for large datasets
- **Index Optimization**: Tuned search indices for legal content

## 🔒 Security Features

- **Authentication**: Secure user login system
- **SSL/TLS**: Encrypted connections to all services
- **Input Sanitization**: Protection against injection attacks
- **Rate Limiting**: API usage controls
- **CORS Configuration**: Secure cross-origin requests

## 🧪 Testing

Run the test suite:
```bash
npm test
```

Test individual components:
```bash
# Test search functionality
python legal_search.py "sample legal query for testing purposes"

# Test OpenSearch connection
node connection.js
```

## 📝 API Response Examples

### Search Response
```json
{
  "results": [
    {
      "id": "case_123",
      "title": "Avitel vs HSBC - Arbitration Case",
      "summary": "Commercial arbitration dispute...",
      "key_facts": ["Contract dispute", "International arbitration"],
      "path": "https://drive.google.com/file/d/xyz"
    }
  ]
}
```

### Analysis Response
```json
{
  "analysis": "## Legal Analysis\n\nBased on the provided cases...\n\n### Precedents\n- Case A establishes...\n\n### Recommendations\n- Consider precedent X..."
}
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/NewFeature`)
3. Follow coding standards and add tests
4. Commit changes (`git commit -m 'Add NewFeature'`)
5. Push to branch (`git push origin feature/NewFeature`)
6. Create Pull Request

## 📄 License

This project is part of the Smart India Hackathon (SIHH) legal technology initiative.

## 🛠️ Built With

- [Express.js](https://expressjs.com/) - Web framework
- [OpenSearch](https://opensearch.org/) - Search and analytics engine
- [MongoDB](https://www.mongodb.com/) - NoSQL database
- [Google Gemini AI](https://deepmind.google/technologies/gemini/) - AI analysis
- [PyTorch](https://pytorch.org/) - Machine learning framework

---

**Note**: This backend is specifically designed for legal research applications. Ensure compliance with legal data handling requirements and maintain appropriate security measures for sensitive legal information.