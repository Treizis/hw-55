import './IngredientItem.css';

interface Props {
    name: string;
    count: number;
    image: string;
    onAdd: () => void;
    onRemove: () => void;
}

const IngredientItem = ({name, count, image, onAdd, onRemove}: Props) => {
    return (
        <div
            className='ingredient-item'
            onClick={() => onAdd()}
        >
            <img
                className='ingredient-item-image'
                src={image} alt={name}
            />
            <div className='ingredient-item-text'>
                <p>{name}</p>
                <p>Количество: {count}</p>
            </div>

            {count > 0 && (
                <button
                    className='ingredient-item-btn'
                onClick={(e) => {
                    e.stopPropagation();
                    onRemove();
                }}>Удалить</button>

            )}
        </div>
    );
};

export default IngredientItem;