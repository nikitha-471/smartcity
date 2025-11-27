const { v4: uuidv4 } = require('uuid');
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../data/complaints.json');

function readComplaints() {
    if (!fs.existsSync(filePath)) return [];
    const data = fs.readFileSync(filePath);
    return JSON.parse(data);
}

function writeComplaints(data) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

const Complaint = {
    getAll: () => readComplaints(),
    getById: (id) => readComplaints().find(c => c.id === id),
    create: (complaint) => {
        const complaints = readComplaints();
        const newComplaint = { id: uuidv4(), status: 'Pending', ...complaint, createdAt: new Date() };
        complaints.push(newComplaint);
        writeComplaints(complaints);
        return newComplaint;
    },
    update: (id, data) => {
        const complaints = readComplaints();
        const index = complaints.findIndex(c => c.id === id);
        if (index === -1) return null;
        complaints[index] = { ...complaints[index], ...data };
        writeComplaints(complaints);
        return complaints[index];
    },
    delete: (id) => {
        let complaints = readComplaints();
        const index = complaints.findIndex(c => c.id === id);
        if (index === -1) return false;
        complaints.splice(index, 1);
        writeComplaints(complaints);
        return true;
    },
    getAnalytics: () => {
        const complaints = readComplaints();
        const total = complaints.length;
        const statusCount = complaints.reduce((acc, c) => {
            acc[c.status] = (acc[c.status] || 0) + 1;
            return acc;
        }, {});
        return { total, statusCount };
    }
};

module.exports = Complaint;