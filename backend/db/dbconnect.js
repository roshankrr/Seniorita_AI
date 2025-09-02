import mongoose from "mongoose";
const dbConnect = async () => {
    try {
        mongoose.connect(process.env.MONGO_DB_URI).then(() => {
        console.log("DB Connected Boys");
    });
    } catch (error) {
        console.log(error,"DB Connect Failed") 
    }

};

export default dbConnect;
