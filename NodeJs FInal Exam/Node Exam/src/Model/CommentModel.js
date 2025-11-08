const mongoose=require('mongoose');

const CommentSchema = mongoose.Schema({
    recipe:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'recipe',
    },
    comment: {
        type: String,
    }
})
module.exports = mongoose.model('comment', CommentSchema)