const CommentModel = require("../Model/CommentModel")

module.exports.AddComments=async (req,res) => {
    try {
        await CommentModel.create(req.body);
        res.json({message:"Comment added success"})
    } catch (error) {
         res.json({ message: error })
    }
}

module.exports.DeleteComments=async (req,res) => {
    try {
        const commentData=await CommentModel.findById(req.params.id);
        // console.log(commentData);
        await CommentModel.findByIdAndDelete(req.params.id)
        res.json({message:"Comment Deleted Success...."})
        
    } catch (error) {
        res.json({ message: error })
    }
}

module.exports.EditComments=async (req,res) => {
    try {
        // console.log(req.params.id);
        // console.log(req.body)
        const commentData=await CommentModel.findByIdAndUpdate(req.params.id,req.body)
        res.json({ message: "Comment Updated success ..." })
        
    } catch (error) {
         res.json({ message: error })
    }
    
}