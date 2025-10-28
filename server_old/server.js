const express = require('express');
const app = express();
const PORT = 5000;

app.get('/test', (req, res) => res.send('Server is working!'));
app.get('/api/notes', (req, res) => res.json([{ id: 1, title: "Note 1" }]));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));







