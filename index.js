const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Set EJS as the templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
    res.render('index', { title: 'Home Page', message: 'Welcome to our Multi-Page Express Application!' });
});

app.get('/about', (req, res) => {
    res.render('about', { title: 'About Us', description: 'This application is built using NodeJS and Express to demonstrate server-side routing and dynamic content rendering.' });
});

app.get('/contact', (req, res) => {
    res.render('contact', { title: 'Contact Us' });
});

// Handle contact form submission
app.post('/contact', (req, res) => {
    const { name, email, message } = req.body;
    console.log(`Contact form submission: Name: ${name}, Email: ${email}, Message: ${message}`);
    res.render('contact-success', { title: 'Message Sent', name });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
