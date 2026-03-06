
function RecipeGallery () {

    const recipes = [
        { id: 1, title: "Spaghetti Carbonara", 
        ingredients:  ["Pasta", "Eggs", "Cheese", "Bacon"], 
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141"
    
    },

    { id: 2, title: "Chicken Salad",
    ingredients: ["Chicken", "Lettuce", "Tomato", "Dressing"],
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c"

    },


    { id: 3, title: "Pancake",
    ingredients: ["Flour", "Eggs", "Milk", "Sugar"],
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93"

    },
    
    ]

    return (

   <div >
    <h1>Recipe Gallery</h1>

    <div className="gallery">
    {recipes.map( recipe =>(

    <div className="recipe-card" key={recipe.id}>
        <h2>{recipe.title}</h2>




        <img
        className="recipe-image"
        src={recipe.image}
        alt={recipe.title}
        // width="250px"
      
        
        
        />

        <ul>
            {recipe.ingredients.map((ingredient, index) => (
                <li key={index}>{ingredient}</li>

            ))}

        </ul>

        </div>
    ))}
</div>
</div>

        
 )

}

export default RecipeGallery;