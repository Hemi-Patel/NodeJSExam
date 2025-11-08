const RecipeModel = require("../Model/RecipeModel");

module.exports.AddRecipe=async (req,res) => {
    try {
        // console.log(req.body);
        await RecipeModel.create(req.body)
        res.json({message:"Recipe Added Success...."})
    } catch (error) {
        res.json({ message: error })
    }   
}
module.exports.ViewRecipe=async (req,res) => {
    try {
        const recipeData=await RecipeModel.find().populate('comment').populate('user');
        console.log(recipeData);
        res.json({AllRecipes:recipeData})
        
    } catch (error) {
        res.json({ message: error })
    }
}
module.exports.DeleteRecipe=async (req,res) => {
    try {
        const recipeData=await RecipeModel.findById(req.params.id);
        // console.log(recipeData);
        await RecipeModel.findByIdAndDelete(req.params.id)
        res.json({message:"Recipe Deleted Success...."})
        
    } catch (error) {
        res.json({ message: error })
    }
}

module.exports.EditRecipe=async (req,res) => {
    try {
        // console.log(req.params.id);
        // console.log(req.body)
        const recipeData=await RecipeModel.findByIdAndUpdate(req.params.id,req.body)
        res.json({ message: "Recipe Updated success ..." })
        
    } catch (error) {
         res.json({ message: error })
    }
    
}