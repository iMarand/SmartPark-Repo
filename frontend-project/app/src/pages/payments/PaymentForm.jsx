import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import Card from '../../components/UI/Card';
import Input from '../../components/UI/Input';
import Select from '../../components/UI/Select';
import Button from '../../components/UI/Button';

const PaymentForm = () => {
    const navigate = useNavigate();
    const [services, setServices] = useState([]);
    const [formData, setFormData] = useState({
        RecordNumber: '',
        PlateNumber: '',
        AmountPaid: '',
        PaymentDate: new Date().toISOString().split('T')[0]
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const { data } = await api.get('/service-packages');
                setServices(data);
            } catch (err) {
                console.error("Error fetching services:", err);
            }
        };
        fetchServices();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });

        // Auto-fill PlateNumber when RecordNumber is selected
        if (e.target.name === 'RecordNumber') {
            const selectedService = services.find(s => s.RecordNumber.toString() === e.target.value);
            if (selectedService) {
                setFormData(prev => ({
                    ...prev,
                    RecordNumber: e.target.value,
                    PlateNumber: selectedService.PlateNumber
                }));
            }
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await api.post('/payments', formData);
            navigate('/payments');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to record payment');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-800">Record Payment</h1>
                <Button variant="ghost" onClick={() => navigate('/payments')}>Cancel</Button>
            </div>

            <Card>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <Select
                        label="Select Service Record"
                        name="RecordNumber"
                        value={formData.RecordNumber}
                        onChange={handleChange}
                        required
                        options={[
                            { value: '', label: 'Select a service record...' },
                            ...services.map(s => ({
                                value: s.RecordNumber,
                                label: `Rec #${s.RecordNumber} - ${s.PlateNumber} (${new Date(s.ServiceDate).toLocaleDateString()})`
                            }))
                        ]}
                    />

                    <Input
                        label="Plate Number"
                        name="PlateNumber"
                        value={formData.PlateNumber}
                        onChange={handleChange}
                        placeholder="Auto-filled from Service Record"
                        readOnly
                        className="opacity-75"
                    />

                    <Input
                        label="Amount Paid (RWF)"
                        name="AmountPaid"
                        type="number"
                        value={formData.AmountPaid}
                        onChange={handleChange}
                        placeholder="e.g. 5000"
                        required
                    />

                    <Input
                        label="Payment Date"
                        name="PaymentDate"
                        type="date"
                        value={formData.PaymentDate}
                        onChange={handleChange}
                        required
                    />

                    {error && (
                        <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm border border-red-100">
                            {error}
                        </div>
                    )}

                    <div className="flex justify-end pt-4">
                        <Button type="submit" disabled={loading}>
                            {loading ? 'Processing...' : 'Confirm Payment'}
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
};

export default PaymentForm;
