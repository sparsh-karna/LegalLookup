# SIHH - Legal Research Platform Frontend

A modern React-based web application designed for legal research and case analysis, featuring AI-powered search capabilities and comprehensive legal document management.

## 🏛️ About

This application provides lawyers, legal professionals, and researchers with an intuitive platform to search, analyze, and manage legal cases and documents. Built with React and Firebase, it offers real-time search functionality, user authentication, and personalized library management.

## ✨ Features

### Core Functionality
- **AI-Powered Legal Search**: Intelligent search across legal documents and case law
- **Case Archive**: Organized repository of legal cases by category (Banking & Finance, Corporate Governance, IPR, Real Estate, etc.)
- **Personal Library**: Save and organize important cases and documents
- **User Authentication**: Secure login system with Google OAuth integration
- **Interactive Chat**: Built-in chatbot for legal assistance

### User Experience
- **Responsive Design**: Mobile-friendly interface optimized for all devices
- **Real-time Search**: Instant search results with markdown rendering
- **Document Management**: Download, save, and organize legal documents
- **Dynamic Navigation**: Seamless routing between different sections

### Technical Features
- **Firebase Integration**: Real-time database and authentication
- **Markdown Support**: Rich text rendering for legal documents
- **Progressive Loading**: Optimized performance with lazy loading
- **Local Storage**: Persistent user sessions and preferences

## 🛠️ Technology Stack

- **Frontend Framework**: React 18.3.1
- **Routing**: React Router DOM 6.26.2
- **Authentication**: Firebase Auth with Google OAuth
- **Database**: Firebase Firestore
- **Styling**: CSS3 with responsive design
- **Markdown**: React Markdown with GitHub Flavored Markdown support
- **Testing**: Jest and React Testing Library

## 📁 Project Structure

```
src/
├── components/
│   ├── App.js              # Main application component
│   ├── Home.js             # Landing page with search
│   ├── Search.js           # Search results and functionality
│   ├── NavBar.js           # Navigation component
│   ├── ChatBot.js          # AI chat interface
│   ├── Login.js            # Authentication components
│   ├── Archive.js          # Legal case categories
│   ├── Details.js          # Case detail pages
│   ├── Mylib.js            # Personal library management
│   └── AboutUs.js          # About page
├── assets/
│   ├── images/             # UI icons and images
│   ├── gifs/               # Animated elements
│   └── fonts/              # Custom typography
├── styles/
│   └── *.css               # Component-specific styling
└── fireBase.js             # Firebase configuration
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager
- Firebase project configuration

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sihh/frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Firebase**
   - Update `src/fireBase.js` with your Firebase configuration
   - Ensure Firebase Authentication and Firestore are enabled

4. **Start the development server**
   ```bash
   npm start
   ```
   
   The application will open at [http://localhost:3000](http://localhost:3000)

## 📜 Available Scripts

### `npm start`
Runs the app in development mode with hot reloading enabled.

### `npm test`
Launches the test runner in interactive watch mode.

### `npm run build`
Builds the app for production to the `build` folder with optimized performance.

### `npm run eject`
**Note: This is a one-way operation!** Ejects from Create React App for full configuration control.

## 🎯 Key Pages & Functionality

### Home Page (`/`)
- Hero section with legal research branding
- Global search functionality
- Feature highlights and vision statement

### Search (`/search`)
- Advanced legal document search
- Markdown rendering of search results
- Save and download functionality
- Expandable result previews

### Archive (`/archive`)
- Categorized legal case browser
- Interactive category selection
- Dynamic routing to case details

### Personal Library (`/mylib`)
- User's saved documents and cases
- Organization and management tools
- Quick access to frequently used resources

### Authentication
- Google OAuth integration
- Persistent user sessions
- Secure document access control

## 🔧 Configuration

### Firebase Setup
The application requires Firebase configuration for:
- User authentication (Google OAuth)
- Document storage and retrieval
- Real-time data synchronization

### Environment Variables
Ensure proper Firebase configuration in `src/fireBase.js`:
```javascript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-domain.firebaseapp.com",
  projectId: "your-project-id",
  // ... other config
};
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is part of the Smart India Hackathon (SIHH) initiative for legal technology innovation.

## 🏗️ Built With

- [React](https://reactjs.org/) - Frontend framework
- [Firebase](https://firebase.google.com/) - Backend services
- [React Router](https://reactrouter.com/) - Client-side routing
- [React Markdown](https://github.com/remarkjs/react-markdown) - Markdown rendering

---

**Note**: This application is designed specifically for legal research and case management. Ensure compliance with legal data handling requirements in your jurisdiction.
