const mongoose = require('mongoose');

const RecipeSchema = mongoose.Schema({
    name: {
        type: String,
    },
    ingredients: {
        type: String,
    },
    recipe: {
        type: String,
    },
    comment:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'comment',
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'user',
    }
})
module.exports = mongoose.model('recipe', RecipeSchema)
