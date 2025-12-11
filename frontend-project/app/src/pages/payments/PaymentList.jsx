import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';
import Table from '../../components/UI/Table';

const PaymentList = () => {
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchPayments();
    }, []);

    const fetchPayments = async () => {
        try {
            const { data } = await api.get('/payments');
            setPayments(data);
        } catch (error) {
            console.error("Failed to fetch payments:", error);
        } finally {
            setLoading(false);
        }
    };

    const columns = [
        { header: "Payment #", accessor: "PaymentNumber" },
        {
            header: "Date",
            accessor: "PaymentDate",
            render: (row) => new Date(row.PaymentDate).toLocaleDateString()
        },
        {
            header: "Amount (RWF)",
            accessor: "AmountPaid",
            render: (row) => parseInt(row.AmountPaid).toLocaleString()
        },
        { header: "Plate Number", accessor: "PlateNumber" },
        { header: "Service Record #", accessor: "RecordNumber" },
    ];

    const actions = (row) => (
        <Button
            variant="ghost"
            className="text-indigo-600 hover:text-indigo-900 hover:bg-indigo-50 px-3 py-1 text-sm pointer-events-auto cursor-pointer"
            onClick={(e) => {
                e.stopPropagation();
                navigate('/bill', { state: { payment: row } });
            }}
        >
            View Bill
        </Button>
    );

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800">Payment History</h1>
                <Button onClick={() => navigate('/payments/add')}>
                    + Record New Payment
                </Button>
            </div>

            <Card>
                <Table columns={columns} data={payments} actions={actions} />
            </Card>
        </div>
    );
};

export default PaymentList;
