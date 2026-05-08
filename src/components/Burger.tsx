import './Burger.css';

interface Props {
    ingredients: { name: string; count: number; id: string }[];
}

const Burger = ({ingredients}: Props) => {
    return (
        <div className="Burger">
            <div className="BreadTop">
                <div className="Seeds1"></div>
                <div className="Seeds2"></div>
            </div>

            {ingredients.map(ing => {
                const layers = [];
                for (let i = 0; i < ing.count; i++) {
                    layers.push(
                        <div
                            key={ing.id + i}
                            className={ing.name}></div>
                    );
                }
                return layers;
            })}

            <div className="BreadBottom"></div>
        </div>
    );
};

export default Burger;