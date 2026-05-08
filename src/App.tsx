import './App.css'
import {useState} from "react";
import IngredientItem from "./components/IngredientItem.tsx";
import type {Ingredient} from "./types.ts";
import meatImg from './assets/meatImage.jpg';
import cheeseImg from './assets/cheeseImage.jpg';
import saladImg from './assets/saladImage.jpg';
import baconImg from './assets/baconImage.jpg';
import Burger from './components/Burger';

const INGREDIENTS: Ingredient[] = [
    {id: crypto.randomUUID(), name: 'Meat', price: 80, image: meatImg},
    {id: crypto.randomUUID(), name: 'Cheese', price: 50, image: cheeseImg},
    {id: crypto.randomUUID(), name: 'Salad', price: 10, image: saladImg},
    {id: crypto.randomUUID(), name: 'Bacon', price: 60, image: baconImg}
]

const App = () => {
    const [ingredients, setIngredients] = useState([
        {id: INGREDIENTS[0].id, name: 'Meat', count: 0},
        {id: INGREDIENTS[1].id, name: 'Cheese', count: 0},
        {id: INGREDIENTS[2].id, name: 'Salad', count: 0},
        {id: INGREDIENTS[3].id, name: 'Bacon', count: 0}
    ]);

    const addOne = (id: string) => {
        setIngredients(prevState => {
            return prevState.map(item => {
                if (item.id === id) {
                    return {
                        ...item,
                        count: item.count + 1
                    };
                }
                return item;
            });
        });
    };

    const removeOne = (id: string) => {
        setIngredients(prevState => prevState.map(item => {
            if (item.id === id) {
                return {
                    ...item,
                    count: item.count > 0 ? item.count - 1 : 0
                };
            }
            return item;
        }));
    };

    const totalPrice = ingredients.reduce((acc, currentIngredient) => {
        const ingredientData = INGREDIENTS.find(item => item.id === currentIngredient.id);
        const price = ingredientData ? ingredientData.price : 0;

        return acc + (price * currentIngredient.count);
    }, 30);

    return (
        <div className="App">
            <div className="container-ingredients">
                <h2>Ingredients</h2>
                {ingredients.map(ingredient => {
                    const staticData = INGREDIENTS.filter(item => item.id === ingredient.id)[0];
                    if (!staticData)
                        return ingredient.name;

                    return (
                        <IngredientItem
                            key={ingredient.id}
                            name={ingredient.name}
                            count={ingredient.count}
                            image={staticData.image}
                            onAdd={() => addOne(ingredient.id)}
                            onRemove={() => removeOne(ingredient.id)}/>
                        )
                    }
                )}
            </div>

            <div className="container-burger">
                <h2>Burger</h2>
                <Burger ingredients={ingredients} />

                <div className="price-display">
                    Total: {totalPrice} сом
                </div>
            </div>
        </div>
    )
};

export default App
