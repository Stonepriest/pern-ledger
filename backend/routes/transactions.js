const express = require('express');
const router = express.Router();
const db = require('../db');
const auth = require('../middleware/auth');

// Create a double-entry transaction safely
router.post('/', auth, async (req, res) => {
  // expected: { reference, description, entries: [{ account_id, amount }, ...] }
  const { reference, description, entries } = req.body;
  if (!entries || !Array.isArray(entries) || entries.length < 2) {
    return res.status(400).json({ message: 'Transaction must have 2+ entries' });
  }

  const sum = entries.reduce((s, e) => s + Number(e.amount), 0);
  if (Math.abs(sum) > 0.001) {
    return res.status(400).json({ message: 'Entries must sum to zero' });
  }

  const client = await db.getClient();
  try {
    await client.query('BEGIN');
    const tRes = await client.query(
      'INSERT INTO transactions (user_id, reference, description) VALUES ($1,$2,$3) RETURNING id',
      [req.user.userId, reference, description]
    );
    const txId = tRes.rows[0].id;
    const insertText = 'INSERT INTO transaction_entries (transaction_id, account_id, amount) VALUES ($1,$2,$3)';
    for (const e of entries) {
      await client.query(insertText, [txId, e.account_id, e.amount]);
    }
    await client.query('COMMIT');
    res.json({ message: 'Transaction recorded', transactionId: txId });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error(err);
    res.status(500).json({ message: 'Failed to create transaction' });
  } finally {
    client.release();
  }
});

// Get ledger entries
router.get('/entries', auth, async (req, res) => {
  const { accountId } = req.query;
  try {
    const q = `SELECT te.*, t.description, t.created_at as tx_created_at
               FROM transaction_entries te
               JOIN transactions t ON t.id = te.transaction_id
               WHERE t.user_id = $1
               ${accountId ? ' AND te.account_id = ' + Number(accountId) : ''}
               ORDER BY te.created_at DESC`;
    const result = await db.query(q, [req.user.userId]);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching entries' });
  }
});

module.exports = router;