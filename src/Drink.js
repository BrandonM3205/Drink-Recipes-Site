const Drink = ({drink}) => {
    return(
        <div className="drink">
            <img className="drink-image" src={process.env.PUBLIC_URL + `/img/${drink.name}.webp`} alt="logo" width="220" height="330"/>
            <div className="drink-text">
                <p className="drink-name">{drink.name}</p>
                <ul>
                {(Object.entries(drink.recipe)).map(ingred => <li className="recipe-ingredient"><p>{`${ingred[0]}`}</p><p>{`${ingred[1]}`}</p></li>)}
                </ul>
            </div>
        </div>
    )
}

export default Drink;