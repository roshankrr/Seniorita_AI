import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
const userControl = () => {
  console.log("Hey see i am running");
};

const email = "roshankumar@gmail.com";
const pass = "1234abcd";

const login = async(body) => {
  if (body.email == email && body.password == pass) {
    const token = jwt.sign({ email: body.email }, process.env.SECRET);
    
    try {
      const saltRounds = 10;
      const encryppass = await bcrypt.hash(body.password, saltRounds);
      const ver=await bcrypt.compare(body.password,encryppass); // if ver== true then you can know that the person is verified with pass

      return { status: 200, verify: "verified", token, encryppass };
    } catch (err) {
      console.error("Hashing error:", err);
      return { status: 500, verify: "hashing-error" };
    }
  } else {
    return { status: 500, verify: "not-verified" };
  }
};

export default { userControl, login };
