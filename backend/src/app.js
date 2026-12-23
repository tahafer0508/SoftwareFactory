require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const leavesController = require('./controllers/leavesController');

app.use(cors());
app.use(express.json());

app.use('/api/leaves', leavesController);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
