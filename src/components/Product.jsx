import React from 'react'


const Product = () => {

    const {addToCard} = userContext(CartContext);

    const products = [
        {
            id:1,
            name : "Laptop",
            price : 90000
        },

        {
            id:2,
            name : "Mobile",
            price : 30000
        },

        {
            id:3,
            name : "Headphone",
            price : 2000
        },
    ]
  return (
    <div>
        <h2>Our Product</h2>

        {products.map((product) =>(
            <div key={product.id}>
             <h3>{product.name}</h3>
             <p>Price : {product.price}</p>

             <button onClick={() => addToCard(product)}>Add to card</button>
            </div>
        ))}
    </div>
  );
};

export default Product