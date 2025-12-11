import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import Card from '../../components/UI/Card';
import Input from '../../components/UI/Input';
import Button from '../../components/UI/Button';

const CarForm = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        PlateNumber: '',
        CarType: '',
        CarSize: '',
        DriverName: '',
        PhoneNumber: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await api.post('/cars', formData);
            navigate('/cars');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save car');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-800">Add New Car</h1>
                <Button variant="ghost" onClick={() => navigate('/cars')}>Cancel</Button>
            </div>

            <Card>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input
                            label="Plate Number"
                            name="PlateNumber"
                            value={formData.PlateNumber}
                            onChange={handleChange}
                            placeholder="e.g. RAA123A"
                            required
                        />
                        <Input
                            label="Driver Name"
                            name="DriverName"
                            value={formData.DriverName}
                            onChange={handleChange}
                            placeholder="Full Name"
                            required
                        />
                        <Input
                            label="Phone Number"
                            name="PhoneNumber"
                            value={formData.PhoneNumber}
                            onChange={handleChange}
                            placeholder="07..."
                            required
                        />
                        <Input
                            label="Car Type"
                            name="CarType"
                            value={formData.CarType}
                            onChange={handleChange}
                            placeholder="e.g. Toyotaolla"
                            required
                        />
                        <Input
                            label="Car Size"
                            name="CarSize"
                            value={formData.CarSize}
                            onChange={handleChange}
                            placeholder="Small/Medium/Large"
                            required
                        />
                    </div>

                    {error && (
                        <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm border border-red-100">
                            {error}
                        </div>
                    )}

                    <div className="flex justify-end pt-4">
                        <Button type="submit" disabled={loading}>
                            {loading ? 'Saving...' : 'Save Car'}
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
};

export default CarForm;
