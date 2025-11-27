const express = require('express');
const router = express.Router();
const Complaint = require('../models/complaint');

router.get('/', (req, res) => { res.json(Complaint.getAll()); });
router.get('/:id', (req, res) => {
    const complaint = Complaint.getById(req.params.id);
    if (!complaint) return res.status(404).json({ message: 'Complaint not found' });
    res.json(complaint);
});
router.post('/', (req, res) => { res.status(201).json(Complaint.create(req.body)); });
router.patch('/:id', (req, res) => {
    const updated = Complaint.update(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: 'Complaint not found' });
    res.json(updated);
});
router.delete('/:id', (req, res) => {
    const success = Complaint.delete(req.params.id);
    if (!success) return res.status(404).json({ message: 'Complaint not found' });
    res.json({ message: 'Deleted successfully' });
});
router.get('/analytics/data', (req, res) => { res.json(Complaint.getAnalytics()); });

module.exports = router;