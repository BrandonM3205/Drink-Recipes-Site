

const AddedIngredients = ({ingredientsList, handleClick}) => {
    return(
        <div className="addedIngredients">
            <p className="ingredientsLabel">Your Ingredients</p>
            <div className="addedIngredientsList">
            {ingredientsList.filter((i) => i.checked === true).map((i) => <p className="ingredient" >{i.name} <button className="X" onClick={() => handleClick(i)}>X</button></p>)}
            </div>
        </div>
    )
}

export default AddedIngredients;