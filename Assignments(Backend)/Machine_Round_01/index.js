let express = require('express')
let mongoose = require('mongoose')
let bcryptjs=  require('bcryptjs')
let app = express()
let User = require('./db/db.js')
let jwt = require("jsonwebtoken")
app.use(express.json())


mongoose.connect("mongodb://127.0.0.1:27017/db").then(()=>{
    console.log("db connected...")
})


app.post("/signUp", async(req,res)=>{
    let {name,email,password,role} = req.body
    let findData = await User.findOne({email})
    console.log(findData,"hjehehe");
    
    if(findData){
        return res.send("user data found...")
    }else{
        let updateddP = await bcryptjs.hash(password,10)
        console.log(updateddP,"dekhoooooo"); 
        let UserInfo = new User({
            name,email,
            password:updateddP,
            role:role||'user'
        })
        await UserInfo.save()
        res.send("done.......")
    }
})


app.post('/login', async(req,res)=>{
    let {email,password} = req.body;
    let findData = await User.findOne({email})
    console.log(findData, "hehehe")
    let validP = await bcryptjs.compare(password, findData.password)
    if(!validP){
        return res.send("good for nothing")
    }

    let token = jwt.sign({name:findData.name, email:findData.email, role:findData.role}, "heheheee")
    console.log(token, "heh");
    
    res.json({msg:"done",token:token})
})


let auth = (req,res,next)=>{
    let token = req.headers.authorization;
    console.log(token, "tokenn");
    
    if(!token){
        return res.send("kaun hai aap")
    }
    let decode = jwt.verify(token,"heheheee")
    console.log((decode,"isse"));

    req.user = decode;
    next()
}


app.get('/me',auth,(req,res)=>{
    let x = {
        name :req.user.name,
        email:req.user.email,
        role:req.user.role,
    }
    res.json(x);
})


app.put('/me',auth,async(req,res)=>{
   let email = req.user.email;
   let data = await User.findOneAndUpdate({email},{name:req.body.name}).select("-password");
   res.send(data)
})


let roleCheck = (role)=>{
    return (req, res, next)=>{
        if(req.user.role!==role){
            return res.send("who are you")
        }
        console.log(req.user, "isko dekho");
        next()
    }
}


app.patch('/users/:id/role',auth,roleCheck("admin"),async(req,res)=>{

   let {role} = req.body

   let data = await User.findByIdAndUpdate(req.params.id, {role:role}).select("-password")

   res.json(data)

})



app.get("/admin",(req,res)=>{
    let token = req.headers.authorization;
    let decode = jwt.verify(token,"heheheee")
    //console.log(token, "tokenn");
    console.log((decode.role,"aya?"));
    
    if(decode.role!="admin"){
        return res.send("kaun hai aap 😒")
    }
    res.send("hellooooo")
})


app.get("/api", auth, roleCheck("admin"),(req,res)=>{
    res.send("hmm")
})  


app.listen(2000, ()=>{
    console.log("server is running...");
})