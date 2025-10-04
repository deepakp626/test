
import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import connectDB from './lib/database.js';
import authRoutes from './routes/auth.js';
import todoRoutes from './routes/todo.js';
import adminRoutes from './routes/admin.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// JWT middleware
app.use((req, res, next) => {
	const auth = req.headers.authorization;
	if (auth && auth.startsWith('Bearer ')) {
		try {
			const token = auth.split(' ')[1];
			const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
			req.user = decoded;
		} catch (e) {
			req.user = null;
		}
	}
	next();
});

app.get('/', (req, res) => {
	res.send('Backend server is running!');
});

app.use('/api/auth', authRoutes);
app.use('/api/todo', todoRoutes);
app.use('/api/admin', adminRoutes);

connectDB().then(() => {
	app.listen(PORT, () => {
		console.log(`Server listening on port ${PORT}`);
	});
});
