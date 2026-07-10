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

//initial outline 

//async / asynchronous functions allow the use of await inside it. 

// Await pauses the execution of the function until the promise is resolved, making it easier to work with asynchronous code.

// fs.readFile() is an asynchronous function that reads the contents of a file. It returns a promise that resolves with the contents of the file as a string. The first argument is the path to the file, and the second argument is the encoding (in this case, "utf8" for UTF-8 encoding).

// JSON.parse() is a built-in JavaScript function that parses a JSON string and converts it into a JavaScript object. In this case, it converts the string read from the file into an array of recipe objects.

// 1. getAllRecipes()

// The function returns the parsed data, which is an array of recipe objects.

async function getAllRecipes() {
    const data = await fs.readFile("recipes-data.json", "utf8");
    const parsedData = JSON.parse(data);
    return parsedData;
}

// 2. getOneRecipe(index)

// initial outline

//getOneRecipe(index) is an asynchronous function that takes an index as an argument. 

// parsedData[index] accesses the recipe at the specified index in the parsed data array. The function returns the recipe object at that index.

async function getOneRecipe(index) {
    const data = await fs.readFile("recipes-data.json", "utf8");
    const parsedData = JSON.parse(data);
    const recipe = parsedData[index];
    return recipe;
}

// 3. getAllRecipeNames()

//initial outline 

//parsedData.map(...) is a built-in JavaScript array method that creates a new array by applying a provided function to each element of the original array. In this case, it extracts the name property from each recipe object.

async function getAllRecipeNames() {
    const data = await fs.readFile("recipes-data.json", "utf8");
    const parsedData = JSON.parse(data);
    const recipeNames = parsedData.map((recipe) => recipe.name);
    return recipeNames;
}

// 4. getRecipesCount()

//initial outline 

//parsedData.length returns the number of elements in the parsed data array, which represents the total number of recipes. The function returns this count.

async function getRecipesCount() {
    const data = await fs.readFile("recipes-data.json", "utf8");
    const parsedData = JSON.parse(data);
    const recipesCount = parsedData.length;
    return recipesCount;
}

// ---------------------------------
// API Endpoints
// ---------------------------------

//initial outline 

// The app.get() method is used to define a route handler for GET requests. It takes two arguments: the route path and a callback function that handles the request and response.

//await pauses the execution of the callback function until the getAllRecipes() promise is resolved, ensuring that the recipes data is available before proceeding.

//res.json() is a method provided by Express to send a JSON response. It automatically sets the Content-Type header to application/json and converts the JavaScript object or array passed to it into a JSON string.

// 1. GET /get-all-recipes

//initial outline

//const recipes = await getAllRecipes(); calls the getAllRecipes() function to retrieve all recipes from the JSON file. The result is stored in the recipes variable.

app.get("/get-all-recipes", async (req, res) => {
    const recipes = await getAllRecipes();
    res.json(recipes);
});

// 2. GET /get-one-recipe/:index

//initial outline

//const recipeIndex = Number(req.params.index); retrieves the index parameter from the request URL and converts it to a number. This index is used to fetch the specific recipe from the JSON file.

//const recipe = await getOneRecipe(recipeIndex); calls the getOneRecipe() function with the provided index to retrieve the corresponding recipe. The result is stored in the recipe variable.

app.get("/get-one-recipe/:index", async (req, res) => {
    const recipeIndex = Number(req.params.index);
    const recipe = await getOneRecipe(recipeIndex);
    res.json(recipe);
});
// 3. GET /get-all-recipe-names

//initial outline

//const recipeNames = await getAllRecipeNames(); calls the getAllRecipeNames() function to retrieve all recipe names from the JSON file. The result is stored in the recipeNames variable.

app.get("/get-all-recipe-names", async (req, res) => {
    const recipeNames = await getAllRecipeNames();
    res.json(recipeNames);
});

// 4. GET /get-recipes-count

//initial outline

//const recipesCount = await getRecipesCount(); calls the getRecipesCount() function to retrieve the total number of recipes from the JSON file. The result is stored in the recipesCount variable.

app.get("/get-recipes-count", async (req, res) => {
    const recipesCount = await getRecipesCount();
    res.json({count: recipesCount});
});