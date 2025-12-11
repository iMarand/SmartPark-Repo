import express from 'express';
import db from '../db.js';

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const { AmountPaid, PaymentDate, PlateNumber, RecordNumber } = req.body;

        const [result] = await db.query('INSERT INTO Payment (AmountPaid, PaymentDate, PlateNumber, RecordNumber) VALUES (?, ?, ?, ?)',
            [AmountPaid, PaymentDate, PlateNumber, RecordNumber]
        );

        res.status(201).json({
            message: 'Payment recorded successfully',
            paymentNumber: result.insertId
        });
    } catch (error) {
        console.error('Error recording payment:', error);
        res.status(500).json({ message: 'Error recording payment' });
    }
});


router.get('/', async (req, res) => {
    try {
        const [payments] = await db.query(`
            SELECT pay.*, c.DriverName, c.PhoneNumber, sp.ServiceDate, p.PackageName, p.PackagePrice FROM Payment pay 
                JOIN Car c ON pay.PlateNumber = c.PlateNumber JOIN ServicePackage sp ON pay.RecordNumber = sp.RecordNumber
                JOIN Package p ON sp.PackageNumber = p.PackageNumber ORDER BY pay.PaymentDate DESC
        `);

        res.json(payments);
    } catch (error) {
        console.error('Error fetching payments:', error);
        res.status(500).json({ message: 'Error fetching payments' });
    }
});


router.get('/bill/:recordNumber', async (req, res) => {
    try {
        const [bill] = await db.query(`
            SELECT sp.RecordNumber, sp.ServiceDate, c.PlateNumber, c.CarType, c.CarSize, c.DriverName, c.PhoneNumber, p.PackageName, p.PackageDescription, p.PackagePrice, pay.AmountPaid, pay.PaymentDate, pay.PaymentNumber FROM ServicePackage 
            sp JOIN Car c ON sp.PlateNumber = c.PlateNumber JOIN Package p ON sp.PackageNumber = p.PackageNumber
            LEFT JOIN Payment pay ON sp.RecordNumber = pay.RecordNumber WHERE sp.RecordNumber = ?
        `, [req.params.recordNumber]);

        if (bill.length === 0) {
            return res.status(404).json({ message: 'Service record not found' });
        }

        res.json(bill[0]);
    } catch (error) {
        console.error('Error generating bill:', error);
        res.status(500).json({ message: 'Error generating bill' });
    }
});

export default router;