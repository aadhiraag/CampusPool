const express = require('express');
const router = express.Router();

// GET /api/links
router.get('/', (req, res) => {
    res.json({
        links: [
            { id: 1, name: "Google", url: "https://www.google.com" },
            { id: 2, name: "CampusPool", url: "https://www.campuspool.com" }
        ]
    });
});

module.exports = router;
