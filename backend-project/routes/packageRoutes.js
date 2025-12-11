import express from 'express';
import db from "../db.js";

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const { PackageName, PackageDescription, PackagePrice } = req.body;

        await db.query(
            'INSERT INTO Package (PackageName, PackageDescription, PackagePrice) VALUES (?, ?, ?)',
            [PackageName, PackageDescription, PackagePrice]
        );

        res.status(201).json({ message: 'Package added successfully' });
    } catch (error) {
        console.error('Error adding package:', error);
        res.status(500).json({ message: 'Error adding package' });
    }
});

router.get('/', async (req, res) => {
    try {
        const [packages] = await db.query('SELECT * FROM Package');
        res.json(packages);
    } catch (error) {
        console.error('Error fetching packages:', error);
        res.status(500).json({ message: 'Error fetching packages' });
    }
});

export default router;
