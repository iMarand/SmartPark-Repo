import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import Table from '../../components/UI/Table';

const CarList = () => {
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchCars();
    }, []);

    const fetchCars = async () => {
        try {
            const { data } = await api.get('/cars');
            setCars(data);
        } catch (error) {
            console.error("Failed to fetch cars:", error);
        } finally {
            setLoading(false);
        }
    };

    const columns = [
        { header: "Plate Number", accessor: "PlateNumber" },
        { header: "Driver Name", accessor: "DriverName" },
        { header: "Phone", accessor: "PhoneNumber" },
        { header: "Type", accessor: "CarType" },
        { header: "Size", accessor: "CarSize" },
    ];

    if (loading) return <div>Loading...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800">Car Management</h1>
                <Button onClick={() => navigate('/cars/add')}>
                    + Add New Car
                </Button>
            </div>

            <Card>
                <Table columns={columns} data={cars} />
            </Card>
        </div>
    );
};

export default CarList;
