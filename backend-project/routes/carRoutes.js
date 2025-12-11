import express from 'express';
import db from "../db.js";

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const { PlateNumber, CarType, CarSize, DriverName, PhoneNumber } = req.body;

        await db.query(
            'INSERT INTO Car (PlateNumber, CarType, CarSize, DriverName, PhoneNumber) VALUES (?, ?, ?, ?, ?)',
            [PlateNumber, CarType, CarSize, DriverName, PhoneNumber]
        );

        res.status(201).json({ message: 'Car added successfully' });
    } catch (error) {
        console.error('Error adding car:', error);
        res.status(500).json({ message: 'Error adding car', error: error.message });
    }
});


router.get('/', async (req, res) => {
    try {
        const [cars] = await db.query('SELECT * FROM Car');
        res.json(cars);
    } catch (error) {
        console.error('Error fetching cars:', error);
        res.status(500).json({ message: 'Error fetching cars' });
    }
});


router.get('/:plateNumber', async (req, res) => {
    try {
        const [cars] = await db.query(
            'SELECT * FROM Car WHERE PlateNumber = ?',
            [req.params.plateNumber]
        );

        if (cars.length === 0) {
            return res.status(404).json({ message: 'Car not found' });
        }

        res.json(cars[0]);
    } catch (error) {
        console.error('Error fetching car:', error);
        res.status(500).json({ message: 'Error fetching car' });
    }
});

export default router;