import express from 'express';
import bodyParser from 'body-parser';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(bodyParser.json());

app.get('/', (req, res) => {
    res.send('Welcome to the backend server!');
});

// Define additional API routes here
app.get('/api/example', (req, res) => {
    res.json({ message: 'This is an example API endpoint.' });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});