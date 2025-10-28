const express = require('express');
const router = express.Router();

// GET /api/notes
router.get('/', (req, res) => {
    res.json({
        notes: [
            { id: 1, title: "Note 1", content: "This is note 1" },
            { id: 2, title: "Note 2", content: "This is note 2" },
            { id: 3, title: "Note 3", content: "This is note 3" }
        ]
    });
});

module.exports = router;


