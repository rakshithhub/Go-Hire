import cors from 'cors';
import cookieParser from 'cookie-parser';
import express from 'express';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
import connectDB from './utils/db/db_config.js';
import userRouter from './routes/user.routes.js';
import companyRouter from './routes/company.routes.js';
import jobRouter from './routes/job.routes.js';
import applicantionRouter from './routes/application.routes.js';

dotenv.config();

const app = express();

//Middleware 
app.use(express.json());
app.use(express.urlencoded({extended: true})); 
app.use(bodyParser.json());
app.use(cookieParser());

const corsOption = {
    origin: 'http://localhost:5173',
    credentials: true 
}

// For Cross Plateform
app.use(cors(corsOption));

// Api's
app.use("/user", userRouter); //User routers
app.use("/company", companyRouter); //Company routers
app.use("/job", jobRouter); //Job routers
app.use("/application", applicantionRouter); //Application routers



// Create server
app.listen(process.env.PORT, ()=>{
    connectDB();
    console.log(`Server running at PORT ${process.env.PORT}`);
});