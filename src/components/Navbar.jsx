import React, { useContext } from 'react'
import { CardContext } from '../context/CardContext'

const Navbar = () => {
    const {cartCount} = useContext(CardContext);

  return (
    <div>
          <h2>Shopping Store</h2>

          <h3>Card Items :{cartCount}</h3>
    </div>
  );
};

export default Navbar