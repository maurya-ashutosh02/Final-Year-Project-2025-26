import mongoose from 'mongoose'

export default function connectDB(){
    mongoose.connect("mongodb://localhost:27017/final-year")
    .then(()=>{
        console.log("ModoDB connected")
    })
    .catch((err)=>{
        console.log("MongoDB connection error:",err)
    })
}