import express from 'express';
import db from "../db.js";

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const { ServiceDate, PlateNumber, PackageNumber } = req.body;

        const [result] = await db.query(
            'INSERT INTO ServicePackage (ServiceDate, PlateNumber, PackageNumber) VALUES (?, ?, ?)',
            [ServiceDate, PlateNumber, PackageNumber]
        );

        res.status(201).json({
            message: 'Service package created successfully',
            recordNumber: result.insertId
        });
    } catch (error) {
        console.error('Error creating service package:', error);
        res.status(500).json({ message: 'Error creating service package' });
    }
});


router.get('/', async (req, res) => {
    try {
        const [services] = await db.query(`
            SELECT sp.RecordNumber, sp.ServiceDate, sp.PlateNumber, c.CarType, c.CarSize, c.DriverName, c.PhoneNumber, p.PackageNumber, p.PackageName, p.PackageDescription, p.PackagePrice FROM ServicePackage
                sp JOIN Car c ON sp.PlateNumber = c.PlateNumber JOIN Package p ON sp.PackageNumber = p.PackageNumber ORDER BY sp.ServiceDate DESC
        `);

        res.json(services);
    } catch (error) {
        console.error('Error fetching service packages:', error);
        res.status(500).json({ message: 'Error fetching service packages' });
    }
});


router.get('/:recordNumber', async (req, res) => {
    try {
        const [services] = await db.query(`
            SELECT sp.*, c.CarType, c.DriverName, p.PackageName, p.PackagePrice FROM ServicePackage 
                sp JOIN Car c ON sp.PlateNumber = c.PlateNumber JOIN Package p ON sp.PackageNumber = p.PackageNumber WHERE sp.RecordNumber = ?`,
            [req.params.recordNumber]);

        if (services.length === 0) {
            return res.status(404).json({ message: 'Service package not found' });
        }

        res.json(services[0]);
    } catch (error) {
        console.error('Error fetching service package:', error);
        res.status(500).json({ message: 'Error fetching service package' });
    }
});

router.put('/:recordNumber', async (req, res) => {
    try {
        const { ServiceDate, PlateNumber, PackageNumber } = req.body;

        await db.query(
            'UPDATE ServicePackage SET ServiceDate = ?, PlateNumber = ?, PackageNumber = ? WHERE RecordNumber = ?',
            [ServiceDate, PlateNumber, PackageNumber, req.params.recordNumber]
        );

        res.json({ message: 'Service package updated successfully' });
    } catch (error) {
        console.error('Error updating service package:', error);
        res.status(500).json({ message: 'Error updating service package' });
    }
});


router.delete('/:recordNumber', async (req, res) => {
    try {
        await db.query(
            'DELETE FROM ServicePackage WHERE RecordNumber = ?',
            [req.params.recordNumber]
        );

        res.json({ message: 'Service package deleted successfully' });
    } catch (error) {
        console.error('Error deleting service package:', error);
        res.status(500).json({ message: 'Error deleting service package' });
    }
});


export default router;