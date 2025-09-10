import mongoose from "mongoose";

const connectDB = async () => {
    try {
        mongoose.connection.on("connected", () => {
            console.log("DB Connected Successfully!!");
        });

        await mongoose.connect(`${process.env.MONGODB_URI}/mern-auth`);
    } catch (err) {
        console.error("MongoDB connection failed ❌", err);
        process.exit(1);
    }
};

export default connectDB;