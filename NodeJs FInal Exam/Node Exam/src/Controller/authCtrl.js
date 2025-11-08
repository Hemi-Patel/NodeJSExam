const UserModel = require("../Model/UserModel")
const bcrypt = require('bcrypt');
const jwt =require('jsonwebtoken')

module.exports.RegisterUser = async (req, res) => {
    const user = await UserModel.findOne({ email: req.body.email })

    if (user) {
        res.json({ message: "user already Exist" })
    } else {
        req.body.password = await bcrypt.hash(req.body.password, 10);

        await UserModel.create(req.body);
        res.json({ message: "Register Success" });
    }
}

module.exports.LoginUser = async (req, res) => {
    const user = await UserModel.findOne({ email: req.body.email });
    // console.log(user);
    
    if (!user) {
        res.json({ message: "User Not Found... Please Register First" });
    } else {
        if (user.email == req.body.email){
            let matchPassword =await bcrypt.compare(req.body.password,user.password);
            if(matchPassword){
                let token = jwt.sign({ UserID: user._id }, "testing");
                // console.log(token); 
                res.json({message:"Login success",data:token})  
            }
            else{
               res.json({message:"Incorrect credential"}) 
            }
        }else{
            res.json({message:"Incorrect credential"})
        }
    }
}