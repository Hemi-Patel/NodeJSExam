const UserModel = require("../Model/UserModel");

module.exports.DeleteUser = async (req, res) => {
    try {        
        const userdata = await UserModel.findById(req.params.id)
        // console.log(userdata);
        await UserModel.findByIdAndDelete(req.params.id);
        
        res.json({ message: "User Deleted success ..." })
    } catch (error) {
        res.json({ message: error })
    }
}
module.exports.EditUser=async (req,res) => {
    try {
        // console.log(req.params.id);
        // console.log(req.body)
        const updatedUser=await UserModel.findByIdAndUpdate(req.params.id,req.body)
        res.json({ message: "User Updated success ..." })
        
    } catch (error) {
         res.json({ message: error })
    }
    
}
module.exports.ViewUser=async (req,res) => {
    try {
        const UserData=await UserModel.find();
        // console.log(UserData);
        res.json({AllUser:UserData})
        
    } catch (error) {
        res.json({ message: error })
    }
}
