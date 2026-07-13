import express from 'express';
import connectDB from './config/DB.js';
import dotenv from 'dotenv';
dotenv.config();
import {sendEmail} from './utils/email/email.js'
import authRoutes from './routes/auth.routes.js';
import productRoutes from './routes/product.routes.js';
import orderRoutes from './routes/order.routes.js';
import categoryRoutes from './routes/category.routes.js';
import cartRoutes from './routes/cart.routes.js';
const app = express();
//port-number
const PORT = process.env.PORT || 3000;
// Connect to MongoDB
connectDB();
// Middleware to parse JSON
app.use(express.json());
//send email
sendEmail(
  "example@example.com",
  "",
  "",
  "Test Email",
  "This is a test email."
);
// Serve static files from the "images" directory
app.use("/images", express.static("images"));
// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/cart', cartRoutes);
app.listen(process.env.PORT || 3000, () => {
    console.log(`Server is running on port ${process.env.PORT || 3000}`);
});