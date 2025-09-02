import express from 'express';
import dotenv from 'dotenv';
import dbConnect from './db/dbconnect.js';
import authRoute from './routes/authRoute.js';
import cookieParser from 'cookie-parser';

dotenv.config(); // Load environment variables
const app=express();

// Add middleware to parse JSON bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // For parsing URL-encoded bodies
app.use('/api/auth',authRoute);
app.use(cookieParser());
dbConnect();

app.get('/',(req,res)=>{
    res.send("heyy");
})
app.use('/users',authRoute);


app.listen(process.env.PORT,()=>{
    console.log("app is running on localhost:"+process.env.PORT);
})
