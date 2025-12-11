import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/auth/Login';
import MainLayout from './components/Layout/MainLayout';
import Dashboard from './pages/dashboard/Dashboard';
import CarList from './pages/cars/CarList';
import CarForm from './pages/cars/CarForm';
import PackageList from './pages/packages/PackageList';
import PackageForm from './pages/packages/PackageForm';
import ServiceList from './pages/services/ServiceList';
import ServiceForm from './pages/services/ServiceForm';
import PaymentList from './pages/payments/PaymentList';
import PaymentForm from './pages/payments/PaymentForm';
import Bill from './pages/payments/Bill';

// Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
	const { user, loading } = useAuth();

	if (loading) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-gray-50">
				<div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
			</div>
		);
	}

	if (!user) {
		return <Navigate to="/login" />;
	}

	return children;
};

function App() {
	return (
		<AuthProvider>
			<BrowserRouter>
				<Routes>
					<Route path="/login" element={<Login />} />

					<Route path="/" element={
						<ProtectedRoute>
							<MainLayout />
						</ProtectedRoute>
					}>
						<Route index element={<Dashboard />} />
						{/* Other routes will be added here */}
						<Route path="cars" element={<CarList />} />
						<Route path="cars/add" element={<CarForm />} />

						<Route path="packages" element={<PackageList />} />
						<Route path="packages/add" element={<PackageForm />} />

						<Route path="services" element={<ServiceList />} />
						<Route path="services/add" element={<ServiceForm />} />

						<Route path="payments" element={<PaymentList />} />
						<Route path="payments/add" element={<PaymentForm />} />
						<Route path="bill" element={<Bill />} />
					</Route>
				</Routes>
			</BrowserRouter>
		</AuthProvider>
	);
}

export default App;
