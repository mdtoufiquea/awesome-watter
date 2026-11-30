import React, { use, useState } from 'react';
import Bottle from '../bottle';
import './Bottles.css'

const Bottles = ({bottlesPromise}) => {

    const [cart, setCart]= useState([])

    const handleCart = (bottle) =>{
        // console.log('clicked by naw btn', bottle)
        const newCart = [...cart, bottle]
        setCart(newCart)
    }

    const bottles = use(bottlesPromise)
    console.log(bottles)

    return (
        <div>
            <h1>Bottles: {bottles.length}</h1>
            <h3>Added to cart: {cart.length}</h3>
           <div className='bottles'>
           {
                bottles.map(bottle => <Bottle key={bottle.id}
                    handleCart={handleCart}
                     bottle={bottle}></Bottle>)
            }
           </div>
        </div>
    );
};

export default Bottles;