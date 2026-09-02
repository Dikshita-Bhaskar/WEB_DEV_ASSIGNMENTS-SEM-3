const express = require("express");
const mongoose = require("mongoose");
const bcryptjs = require("bcryptjs");
const app = express();
let User = require('./db/db.js')
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/db").then(()=>{
    console.log("db connected...")
})



//Create Signup API
// app.post("/signUp", async(req,res)=>{
//     let {name,email,password} = req.body
//     let updateddP = await bcryptjs.hash(password,10)
//     console.log(updateddP,"dekhoooooo"); 
//     let UserInfo = new User({
//         name,email,
//         password:updateddP,
//     })
//     await UserInfo.save()
//     res.send("done.......")
// })


// Check Existing User
app.post("/signUp", async(req,res)=>{
    let {name,email,password} = req.body
    let findData = await User.findOne({email})
    console.log(findData,"user_data");
    
    if(findData){
        return res.send("user data found...")
    }else{
        let updateddP = await bcryptjs.hash(password,10)
        console.log(updateddP,"dekhoooooo"); 
        let UserInfo = new User({
            name,email,
            password:updateddP
        })
        await UserInfo.save()
        res.send("done.......")
    }
})


//Signup Flow
//post is used for the data that we send to the server so we write our code in post and by req.body we access the data provided to bthe server, then by using findone we find if the user data is already exists or not, if it exisits that means the user has already signed up but if not then we will create a new user using user schema and fill in the name, email,pass details and make it a new user after hashing the password



//Secure User Registration
//the same as above signUp code



app.listen(4000, (req,res)=>{
    console.log("server running...");
})