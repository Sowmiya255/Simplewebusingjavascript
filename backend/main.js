import express from "express";
const app = express();
import cors from "cors";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import bodyParser from "body-parser";
 
app.use(cors());
app.use(bodyParser.json());

const users =[] ;
const verifyToken = (req,res,next) => {

}
app.post('/signUp',async(req,res) => {
    try{
        const{username,password} = req.body;
        const hashPassword = await bcrypt.hash(password,10);
        users.push({username,password : hashPassword});
        console.log(users);

        res.status(201).send("User created Successfully");
    }
    catch(error) {
       res.status(500).send("error creating user");
    }
})

const secretKey = "abcdef";

const port = 3000;

app.get('/',(req,res) =>{
    res.send("hello world");
})

app.listen(port,() => {
    console.log(`backend is running in the port:http://localhost:${port}`)
})
