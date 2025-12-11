import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import Card from '../../components/UI/Card';
import Input from '../../components/UI/Input';
import Button from '../../components/UI/Button';

const PackageForm = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        PackageName: '',
        PackageDescription: '',
        PackagePrice: ''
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
            await api.post('/packages', formData);
            navigate('/packages');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save package');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-800">Add New Package</h1>
                <Button variant="ghost" onClick={() => navigate('/packages')}>Cancel</Button>
            </div>

            <Card>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <Input
                        label="Package Name"
                        name="PackageName"
                        value={formData.PackageName}
                        onChange={handleChange}
                        placeholder="e.g. Basic Wash"
                        required
                    />
                    <Input
                        label="Description"
                        name="PackageDescription"
                        value={formData.PackageDescription}
                        onChange={handleChange}
                        placeholder="Details about the package"
                    />
                    <Input
                        label="Price (RWF)"
                        name="PackagePrice"
                        type="number"
                        value={formData.PackagePrice}
                        onChange={handleChange}
                        placeholder="5000"
                        required
                    />

                    {error && (
                        <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm border border-red-100">
                            {error}
                        </div>
                    )}

                    <div className="flex justify-end pt-4">
                        <Button type="submit" disabled={loading}>
                            {loading ? 'Saving...' : 'Save Package'}
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
};

export default PackageForm;
