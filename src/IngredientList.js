const IngredientList = ({myRef, ingredientsList, displayIngredientList, handleClick}) => {
    return(
        <div className='ingredientList' ref={myRef}>
      {ingredientsList.filter((i) => displayIngredientList(i) && !i.checked).map((i) => <p className="ingredientChoice" onClick={() => handleClick(i)}>{i.name}</p>)}
      </div>
    )
}

export default IngredientList;