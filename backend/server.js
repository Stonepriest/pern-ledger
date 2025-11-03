require('dotenv').config();
const express = require('express');
const app = express();
const cors = require('cors');
const db = require('./db');

app.use(cors());
app.use(express.json());

const authRouter = require('./routes/auth');
const txRouter = require('./routes/transactions');
const exportRouter = require('./routes/export');

app.use('/api/auth', authRouter);
app.use('/api/transactions', txRouter);
app.use('/api/export', exportRouter);

// health
app.get('/api/health', (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 4000;

// initialize DB schema if needed (simple approach)
const fs = require('fs');
const path = require('path');
const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');

(async () => {
  try {
    await db.query(schema);
    app.listen(PORT, () => console.log('Server listening on', PORT));
  } catch (err) {
    console.error('Failed to initialize DB schema', err);
    process.exit(1);
  }
})();