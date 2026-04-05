import express from 'express';
import dns from 'dns';
import mongoose from 'mongoose';
import { shortUrl, getOriginalUrl } from './Controllers/url.js';

const app = express();
//mongoDB connection
dns.setServers(['1.1.1.1', '8.8.8.8']);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.set('views', './views');

// MongoDB connection
mongoose.connect("mongodb+srv://tanmoydeb064_db_user:Fj24rFLLcUWYo2aN@cluster0.nbohvja.mongodb.net/",
    { dbName: "NodeJs" }
).then(() => { console.log("✅ MongoDB Connected Successfully👽👽"); })
    .catch((err) => { console.log("❌ MongoDB Connection Error:", err.message); });

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({status: "OK", message: "Server is running"});
});

// Home route
app.get('/', (req, res) => {
    console.log("📍 GET / - Rendering index page");
    res.render('index', { shortUrl: null });
});

// Shorten URL route
console.log("🔗 Setting up POST /short route");
app.post('/short', shortUrl);

// Redirect route - must be last to avoid conflicts
app.get('/:shortCode', getOriginalUrl);

const port = 1000;
app.listen(port, () => {
    console.log(`\n🚀 Server is running on port ${port}`);
    console.log(`📍 Visit http://localhost:${port}`);
    console.log(`🏥 Health check: http://localhost:${port}/health\n`);
});