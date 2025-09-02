import jwt from "jsonwebtoken";
const gentoken=async (email)=>{
    try {
        const token = await jwt.sign({ email: email }, process.env.SECRET);
        return token;
        
    } catch (error) {
        console.log(error,"Error while generating token");
    }

}

export default gentoken;
