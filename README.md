# URL Shortener

A fast and simple URL Shortener web application built with **Node.js, Express, MongoDB (Mongoose), and EJS**. This application takes long URLs and generates a clean, shortened link that redirects users to the original destination.

## 🚀 Technologies Used
* **Backend:** Node.js, Express.js
* **Database:** MongoDB (via Mongoose)
* **View Engine:** EJS (Embedded JavaScript templates)
* **ID Mapping:** ShortID (for generating unique database identifiers)

## 📦 Local Installation

To run this application locally, you will need to have [Node.js](https://nodejs.org/en/) and [MongoDB](https://www.mongodb.com/) installed on your machine.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/tanmoydeb22/URL-Shortener.git
   cd "URL Shortener"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up Environment Variables:**
   Create a `.env` file in the root directory (if required by the `server.js` file) to store your MongoDB connection string and Port:
   ```env
   PORT=3000
   # Example MongoDB URI:
   # MONGODB_URI=mongodb://localhost:27017/url_shortener
   ```

4. **Start the application:**
   ```bash
   npm start
   ```

5. **Open in your browser:**
   Navigate to `http://localhost:3000` (or whatever port you configured) to see the application running.

## 🌐 Deployment
This application is designed to be easily deployable on platforms like Netlify, Heroku, or Render. When deploying, ensure your host supports running Node.js environments and that you copy over your MongoDB connection string to the host's Environment Variables settings!
