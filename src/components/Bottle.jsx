import React from 'react';
import './Bottle.css'

const Bottle = ({bottle, handleCart}) => {
    console.log(bottle)
    return (
        <div className='card bottle'>
            <img src={bottle.img} alt="" />
            <h3>{bottle.name}</h3>
            <p>${bottle.price}</p>
            <p>{bottle.stock} Remaining</p>
            <button onClick={()=>handleCart(bottle)}>By now</button>
        </div>
    );
};

export default Bottle;