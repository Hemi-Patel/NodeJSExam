const RecipeModel = require("../Model/RecipeModel");

module.exports.ViewRecipes=async (req,res) => {
    try {
        const recipeData=await RecipeModel.find();
        // console.log(recipeData);
        res.json({AllRecipes:recipeData})
        
    } catch (error) {
        res.json({ message: error })
    }
}
