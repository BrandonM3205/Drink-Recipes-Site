import Drink from './Drink.js';

const Recipes = ({displayRecipes}) => {
    return(
        <div className="recipes">
            <p className="recipesLabel">Your Recipes</p>
        {displayRecipes.length === 0 ? <p>Add more ingredients for recipes to show up here</p> : displayRecipes.map((drink) => <Drink drink={drink}/>)}
        </div>
    )
}

export default Recipes;