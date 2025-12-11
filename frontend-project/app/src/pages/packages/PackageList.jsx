import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import Table from '../../components/UI/Table';

const PackageList = () => {
    const [packages, setPackages] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchPackages();
    }, []);

    const fetchPackages = async () => {
        try {
            const { data } = await api.get('/packages');
            setPackages(data);
        } catch (error) {
            console.error("Failed to fetch packages:", error);
        } finally {
            setLoading(false);
        }
    };

    const columns = [
        { header: "Name", accessor: "PackageName" },
        { header: "Description", accessor: "PackageDescription" },
        {
            header: "Price (RWF)",
            accessor: "PackagePrice",
            render: (row) => parseInt(row.PackagePrice).toLocaleString()
        },
    ];

    if (loading) return <div>Loading...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800">Package Management</h1>
                <Button onClick={() => navigate('/packages/add')}>
                    + Add New Package
                </Button>
            </div>

            <Card>
                <Table columns={columns} data={packages} />
            </Card>
        </div>
    );
};

export default PackageList;
