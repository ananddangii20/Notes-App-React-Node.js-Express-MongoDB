import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import noteroute from './routes/note.route.js'
import cors from "cors";

const app = express();

app.use(cors({
  origin: "http://localhost:5174",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));


dotenv.config();



//Db conection
try {
    mongoose.connect(process.env.dburl);
    console.log("Database connected!");
} catch (error) {
     console.log("Database connection failed!");
};


//route
app.use(express.json())
app.use('/api/v1/notesapp' , noteroute );


app.listen(3000 ,()=>{
    console.log("server is running !")
});