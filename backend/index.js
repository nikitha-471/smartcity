const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const complaintRoutes = require('./routes/complaints');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/complaints', complaintRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));