import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Card from '../../components/UI/Card';
import Button from '../../components/UI/Button';

const Bill = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const payment = location.state?.payment;

    if (!payment) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-500">No bill data available.</p>
                <Button onClick={() => navigate('/payments')} className="mt-4">
                    Back to Payments
                </Button>
            </div>
        );
    }

    return (
        <div className="max-w-xl mx-auto space-y-6">
            <div className="flex justify-between items-center print:hidden">
                <Button variant="secondary" onClick={() => navigate('/payments')}>
                    &larr; Back
                </Button>
                <Button onClick={() => window.print()}>
                    Print Bill
                </Button>
            </div>

            <Card className="print:shadow-none print:border-none">
                <div className="text-center border-b border-gray-100 pb-6 mb-6">
                    <h1 className="text-3xl font-bold text-gray-800">SmartPark</h1>
                    <p className="text-gray-500">Car Washing Services</p>
                    <p className="text-sm text-gray-400 mt-1">Rubavu District, Western Province</p>
                </div>

                <div className="space-y-6">
                    <div className="flex justify-between items-end">
                        <div className="text-left">
                            <p className="text-xs text-gray-400 uppercase tracking-wider">Billed To</p>
                            <p className="font-bold text-lg">{payment.DriverName || "Guest Driver"}</p>
                            <p className="text-gray-600">{payment.PlateNumber}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-xs text-gray-400 uppercase tracking-wider">Receipt #</p>
                            <p className="font-bold text-gray-800">{payment.PaymentNumber}</p>
                            <p className="text-sm text-gray-500">{new Date(payment.PaymentDate).toLocaleDateString()}</p>
                        </div>
                    </div>

                    <div className="pt-4">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="text-left py-2 text-gray-500 font-medium">Description</th>
                                    <th className="text-right py-2 text-gray-500 font-medium">Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b border-gray-100">
                                    <td className="py-4">
                                        <p className="font-medium text-gray-800">Car Wash Service</p>
                                        <p className="text-sm text-gray-500">Record Ref: #{payment.RecordNumber}</p>
                                    </td>
                                    <td className="py-4 text-right font-bold text-gray-800">
                                        {parseInt(payment.AmountPaid).toLocaleString()} RWF
                                    </td>
                                </tr>
                            </tbody>
                            <tfoot>
                                <tr>
                                    <td className="pt-4 text-right font-medium text-gray-600">Total Paid:</td>
                                    <td className="pt-4 text-right font-extrabold text-xl text-indigo-600">
                                        {parseInt(payment.AmountPaid).toLocaleString()} RWF
                                    </td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>

                    <div className="text-center pt-8 text-sm text-gray-400 italic">
                        Thank you for choosing SmartPark!
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default Bill;
