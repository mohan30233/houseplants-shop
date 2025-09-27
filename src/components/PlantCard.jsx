import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from '../redux/cartSlice';

const PlantCard = ({ plant }) => {
  const [added, setAdded] = useState(false);
  const dispatch = useDispatch();

  const handleAdd = () => {
    dispatch(addItem(plant));
    setAdded(true);
  };

  return (
    <div className="plant-card">
      <img src={plant.thumbnail} alt={plant.name} />
      <h4>{plant.name}</h4>
      <p>${plant.price}</p>
      <button onClick={handleAdd} disabled={added}>
        {added ? 'Added' : 'Add to Cart'}
      </button>
    </div>
  );
};

export default PlantCard;
