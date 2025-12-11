import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import Card from '../../components/UI/Card';
import Input from '../../components/UI/Input';
import Select from '../../components/UI/Select';
import Button from '../../components/UI/Button';

const ServiceForm = () => {
    const navigate = useNavigate();
    const [cars, setCars] = useState([]);
    const [packages, setPackages] = useState([]);
    const [formData, setFormData] = useState({
        PlateNumber: '',
        PackageNumber: '',
        ServiceDate: new Date().toISOString().split('T')[0]
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [carsRes, packagesRes] = await Promise.all([
                    api.get('/cars'),
                    api.get('/packages')
                ]);
                setCars(carsRes.data);
                setPackages(packagesRes.data);
            } catch (err) {
                console.error("Error fetching dependencies:", err);
                setError("Failed to load cars or packages");
            }
        };
        fetchData();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await api.post('/service-packages', formData);
            navigate('/services');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save service record');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-800">Record Service</h1>
                <Button variant="ghost" onClick={() => navigate('/services')}>Cancel</Button>
            </div>

            <Card>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <Select
                        label="Select Car"
                        name="PlateNumber"
                        value={formData.PlateNumber}
                        onChange={handleChange}
                        required
                        options={[
                            { value: '', label: 'Select a car...' },
                            ...cars.map(c => ({ value: c.PlateNumber, label: `${c.PlateNumber} - ${c.DriverName}` }))
                        ]}
                    />

                    <Select
                        label="Select Package"
                        name="PackageNumber"
                        value={formData.PackageNumber}
                        onChange={handleChange}
                        required
                        options={[
                            { value: '', label: 'Select a package...' },
                            ...packages.map(p => ({
                                value: p.PackageNumber,
                                label: `${p.PackageName} (${p.PackagePrice} RWF)`
                            }))
                        ]}
                    />

                    <Input
                        label="Service Date"
                        name="ServiceDate"
                        type="date"
                        value={formData.ServiceDate}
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
                            {loading ? 'Processing...' : 'Record Service'}
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
};

export default ServiceForm;
