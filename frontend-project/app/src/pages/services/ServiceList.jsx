import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import Table from '../../components/UI/Table';

const ServiceList = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchServices();
    }, []);

    const fetchServices = async () => {
        try {
            const { data } = await api.get('/service-packages');
            setServices(data);
        } catch (error) {
            console.error("Failed to fetch services:", error);
        } finally {
            setLoading(false);
        }
    };

    const columns = [
        { header: "Record #", accessor: "RecordNumber" },
        {
            header: "Date",
            accessor: "ServiceDate",
            render: (row) => new Date(row.ServiceDate).toLocaleDateString()
        },
        { header: "Plate Number", accessor: "PlateNumber" },
        { header: "Package ID", accessor: "PackageNumber" },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800">Service History</h1>
                <Button onClick={() => navigate('/services/add')}>
                    + Record New Service
                </Button>
            </div>

            <Card>
                <Table columns={columns} data={services} />
            </Card>
        </div>
    );
};

export default ServiceList;
