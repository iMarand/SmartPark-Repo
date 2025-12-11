
import 'dotenv/config';
import cors from 'cors';
import express from "express";
import session from "express-session";

import carRoutes from './routes/carRoutes.js';
import packageRoutes from './routes/packageRoutes.js';
import servicePackageRoutes from './routes/servicePackageRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';
import reportRoutes from './routes/reportRoutes.js';
import authRoutes from './routes/authRoutes.js';

const app = express();
const PORT = process.env.PORT;
const URL_ORIGIN = `http://${process.env.HOST}:${PORT}`;

app.use(cors({
	// origin: URL_ORIGIN,
	origin: "http://localhost:5173",
	credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
	secret: process.env.SESSION_SECRET,
	resave: false,
	saveUninitialized: false,
	cookie: {
		secure: false,
		httpOnly: true,
		maxAge: 1000 * 60 * 60 * 24
	}
}));

app.use('/api/auth', authRoutes);
app.use('/api/cars', carRoutes);
app.use('/api/packages', packageRoutes);
app.use('/api/service-packages', servicePackageRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/reports', reportRoutes);


app.get('/', (req, res) => {
	res.json({ message: 'CWSMS Backend API Server Running (Test)' });
});


app.listen(PORT, () => {
	console.log({
		status: "Running",
		message: `Server running at ${URL_ORIGIN}`
	});
});



