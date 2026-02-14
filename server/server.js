import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import router from "./routes/taskRoute.js";
import dns from 'node:dns';
import cors from 'cors'

dns.setServers(['192.168.0.1', '8.8.8.8']);

dotenv.config() //load .env vars

const app = express();
const port = process.env.PORT;
app.use(cors());
app.use(express.json()) //parse json
//console.log("Attempting to connect with URI:", process.env.MONGO_URI);
mongoose.connect(process.env.MONGO_URI)
.then(()=>{console.log(`Connected to MONGO DB: ${process.env.MONGO_URI}`)})
.catch((error)=>{console.log("Error connecting to DB :- "+error.message)});

app.get('/',(req,res) => {
    res.send("Server is running");
})

app.use('/task',router); //creating task :- /task/add

app.listen(port, ()=>{
    console.log(`Server is up and running :- ${port}`);
})