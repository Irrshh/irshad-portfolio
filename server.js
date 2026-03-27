const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const cors = require('cors');
require('dotenv').config();

const app = express();

// --- MIDDLEWARE ---
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// --- ISOLATED DATABASE CONNECTION ---
const mongoURI = process.env.MONGO_URI;
if (mongoURI) {
    mongoose.connect(mongoURI)
        .then(() => console.log('✅ Gold DB Connected'))
        .catch(err => console.error('❌ Database connection error:', err.message));
}

// --- DATABASE SCHEMA ---
const Message = mongoose.model('IrshadMessage', new mongoose.Schema({
    name: String, 
    email: String, 
    message: String, 
    date: { type: Date, default: Date.now }
}));

// --- ROUTES ---
app.post('/api/contact', async (req, res) => {
    try {
        const msg = new Message(req.body);
        await msg.save();
        res.status(201).json({ success: true });
    } catch (err) { 
        res.status(500).send(err); 
    }
});

// Catch-all route guarantees the HTML loads (Express 5 Compatible)
app.get(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// --- START SERVER ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Irshad Portfolio Live on port ${PORT}`));