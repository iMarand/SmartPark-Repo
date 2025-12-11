import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import Card from '../../components/UI/Card';
import Table from '../../components/UI/Table';

const Dashboard = () => {
    const [reports, setReports] = useState([]);
    const [stats, setStats] = useState({ totalAmount: 0, totalTransactions: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchReports();
    }, []);

    const fetchReports = async () => {
        try {
            const { data } = await api.get('/reports/daily');
            // Backend returns: { date, transactions, totalAmount, totalTransactions }
            setReports(data.transactions || []);
            setStats({
                totalAmount: data.totalAmount || 0,
                totalTransactions: data.totalTransactions || 0
            });
        } catch (error) {
            console.error("Failed to fetch reports:", error);
        } finally {
            setLoading(false);
        }
    };

    const columns = [
        { header: "Date", accessor: "PaymentDate", render: (row) => new Date(row.PaymentDate).toLocaleDateString() },
        { header: "Plate Number", accessor: "PlateNumber" },
        { header: "Package", accessor: "PackageName" },
        { header: "Description", accessor: "PackageDescription" },
        { header: "Amount Paid", accessor: "AmountPaid", render: (row) => `${parseInt(row.AmountPaid).toLocaleString()} RWF` },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-800">Administrator Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
                    <p className="text-blue-100 text-sm font-medium uppercase tracking-wider">Daily Revenue</p>
                    <h3 className="text-3xl font-bold mt-2">{parseInt(stats.totalAmount).toLocaleString()} RWF</h3>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <p className="text-gray-500 text-sm font-medium uppercase tracking-wider">Transactions</p>
                    <h3 className="text-3xl font-bold mt-2 text-gray-800">{stats.totalTransactions}</h3>
                </div>
                {/* Placeholder for more stats */}
            </div>

            <Card title="Daily Sales Report">
                {loading ? (
                    <div className="p-8 text-center text-gray-500">Loading reports...</div>
                ) : (
                    <Table columns={columns} data={reports} />
                )}
            </Card>
        </div>
    );
};

export default Dashboard;
