# NewsPulse - Real-Time News Dashboard
NewsPulse is a modern, responsive React-based web application built with Vite that delivers real-time news from various sources worldwide. The application features an intuitive card-based layout, category filtering, and powerful search functionality.

## ✨ Features
* **Real-Time News Feed:** Fetches latest news articles from NewsAPI (https://newsapi.org/v2)
* **Category Filtering:** Browse news by categories (General, Business, Technology, Sports, Entertainment, Health, Science)
* **Search Functionality:** Find specific news articles using keyword search
* **Responsive Card Layout:** Clean, modern card-based display with hover effects
* **External Article Links:** One-click access to full articles in new browser tabs
* **Lightning Fast:** Built with Vite for optimal development experience and performance
* **Clean UI/UX:** Intuitive interface with smooth navigation and loading states

## 📸 Screenshots
![News App](newsapp.jpg)

## 🛠️ Tech Stack
* **React 19** - Frontend library with Hooks
* **Vite 7** - Next-generation frontend tooling
* **Fetch API** - HTTP client for API requests
* **Tailwind CSS 4** - Styling and responsive design
* **ES6+ JavaScript** - Modern JavaScript feature

## API & Data
* NewsAPI v2 - News data source
* Environment Variables - Secure API key management

## 📋 Prerequisites
Before you begin, ensure you have:

* Node.js (v18 or higher recommended)
* npm, yarn, or pnpm package manager
* NewsAPI key (free tier available)

## 🔧 Installation & Setup
### 1. Clone the repository
```
git clone https://github.com/yourusername/newspulse.git
cd newspulse
```

### 2. Install dependencies
```
npm install
```

### 3. Configure API Key
* Get your free API key from [NewsAPI.org](https://newsapi.org/docs/get-started)
* Create a .env file in the root directory
* Add your API key:
```
VITE_API_KEY = <your_api_key>
```

### 4. Start the Development Server
```
npm run dev
```

### 5. Open your browser
Application will be running at: http://localhost:5173/


## 📄  License
This project is licensed under the MIT License - see the LICENSE file for details.