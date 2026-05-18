import mongoose from "mongoose";

const connectDB = async( )=> {
    await mongoose.connect('mongodb+srv://MealZIp:mahender9390@cluster0.k2rcjtt.mongodb.net/mealzip').then(()=>console.log("DB Connected"));
}

export  {connectDB}