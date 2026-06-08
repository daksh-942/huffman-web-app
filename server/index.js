require("dotenv").config();
require("dns").setDefaultResultOrder("ipv4first");
const express=require("express");
const mongoose=require("mongoose");
const cors=require("cors");
const cookieParser=require("cookie-parser");

const authRoute=require("./routes/authRoutes");
const fileRoute=require("./routes/fileRoutes");

const app=express();


app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials:true
}))

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth",authRoute);
app.use("/api/files",fileRoute);

mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log("mongo successfully connected");
    app.listen(process.env.PORT || 5000, ()=> console.log("server running"))
})
.catch(err=>console.log(err));
