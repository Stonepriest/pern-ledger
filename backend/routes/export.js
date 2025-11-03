const express = require('express');
const router = express.Router();
const db = require('../db');
const ExcelJS = require('exceljs');
const auth = require('../middleware/auth');

router.get('/excel', auth, async (req, res) => {
  try {
    const entries = await db.query(
      `SELECT te.*, t.description, t.created_at as tx_created_at, a.name as account_name
       FROM transaction_entries te
       JOIN transactions t ON t.id = te.transaction_id
       JOIN accounts a ON a.id = te.account_id
       WHERE t.user_id = $1
       ORDER BY te.created_at`,
      [req.user.userId]
    );

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet('Ledger');
    sheet.columns = [
      { header: 'Date', key: 'date', width: 20 },
      { header: 'Transaction', key: 'transaction', width: 30 },
      { header: 'Account', key: 'account', width: 30 },
      { header: 'Amount', key: 'amount', width: 15 }
    ];

    entries.rows.forEach(r => {
      sheet.addRow({ date: r.created_at, transaction: r.description, account: r.account_name, amount: Number(r.amount) });
    });

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=ledger.xlsx');
    await workbook.xlsx.write(res);
    res.end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Export failed' });
  }
});

module.exports = router;