// ---------------------------------
// Boilerplate Code to Set Up Server
// ---------------------------------
import express from "express";
import fs from "fs/promises";

const app = express();
const port = 3001;

app.use(express.json());

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
// ---------------------------------
// Helper Functions
// ---------------------------------

// 1. getAllRecipes()

async function getAllRecipes() {
    const data = await fs.readFile("recipes-data.json", "utf8");
    const parsedData = JSON.parse(data);
    return parsedData;
}

// 2. getOneRecipe(index)

async function getOneRecipe(index) {
    const data = await fs.readFile("recipes-data.json", "utf8");
    const parsedData = JSON.parse(data);
    const recipe = parsedData[index];
    return recipe;
}

// 3. getAllRecipeNames()

async function getAllRecipeNames() {
    const data = await fs.readFile("recipes-data.json", "utf8");
    const parsedData = JSON.parse(data);
    const recipeNames = parsedData.map((recipe) => recipe.name);
    return recipeNames;
}

// 4. getRecipesCount()

async function getRecipesCount() {
    const data = await fs.readFile("recipes-data.json", "utf8");
    const parsedData = JSON.parse(data);
    const recipesCount = parsedData.length;
    return recipesCount;
}

// ---------------------------------
// API Endpoints
// ---------------------------------

// 1. GET /get-all-recipes

app.get("/get-all-recipes", async (req, res) => {
    const recipes = await getAllRecipes();
    res.json(recipes);
});

// 2. GET /get-one-recipe/:index

app.get("/get-one-recipe/:index", async (req, res) => {
    const recipeIndex = Number(req.params.index);
    const recipe = await getOneRecipe(recipeIndex);
    res.json(recipe);
});
// 3. GET /get-all-recipe-names

app.get("/get-all-recipe-names", async (req, res) => {
    const recipeNames = await getAllRecipeNames();
    res.json(recipeNames);
});

// 4. GET /get-recipes-count

app.get("/get-recipes-count", async (req, res) => {
    const recipesCount = await getRecipesCount();
    res.json({count: recipesCount});
});