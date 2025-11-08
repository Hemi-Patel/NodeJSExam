const mongoose=require('mongoose');

const UserSchema=mongoose.Schema({

    userName:{
        type:String
    },
    email:{
        type:String,
    },
    password:{
        type:String,
    },
    role:{
        type:String,
        enum:["User","Admin"]
    }
})
module.exports=mongoose.model('user',UserSchema);