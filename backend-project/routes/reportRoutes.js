import express from 'express';
import db from "../db.js";

const router = express.Router();

router.get('/daily', async (req, res) => {
    try {
        const { date } = req.query;
        const reportDate = date || new Date().toISOString().split('T')[0];

        const [report] = await db.query(`
            SELECT c.PlateNumber, p.PackageName, p.PackageDescription, pay.AmountPaid, pay.PaymentDate FROM Payment 
                pay JOIN Car c ON pay.PlateNumber = c.PlateNumber JOIN ServicePackage sp ON pay.RecordNumber = sp.RecordNumber
                JOIN Package p ON sp.PackageNumber = p.PackageNumber WHERE DATE(pay.PaymentDate) = ? ORDER BY pay.PaymentDate DESC
        `, [reportDate]);

        const total = report.reduce((sum, item) => sum + parseFloat(item.AmountPaid), 0);

        res.json({
            date: reportDate,
            transactions: report,
            totalAmount: total,
            totalTransactions: report.length
        });
    } catch (error) {
        console.error('Error generating daily report:', error);
        res.status(500).json({ message: 'Error generating daily report' });
    }
});

router.get('/summary', async (req, res) => {
    try {
        const [summary] = await db.query(`
            SELECT DATE(pay.PaymentDate) as Date, COUNT(*) as TotalTransactions, SUM(pay.AmountPaid) as TotalAmount FROM Payment 
                pay GROUP BY DATE(pay.PaymentDate) ORDER BY Date DESC
        `);

        res.json(summary);
    } catch (error) {
        console.error('Error generating summary report:', error);
        res.status(500).json({ message: 'Error generating summary report' });
    }
});

export default router;