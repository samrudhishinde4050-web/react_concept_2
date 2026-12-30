
import React, { useState, useMemo } from 'react';

//useMemo (is React Hook used to memorize(remeber) the result of caluation, React does not need to recalculate it on every render )

// Syntax :- 
// const memorizeValue = use Memo(() =>{
// return calculation;
//},[dependencies]);

const UseMemoExample = () => {

    const [price, setPrice] = useState(100);
    const [quantity, setQuantity] = useState(2);
    const [count, setCount] = useState(0);

    const total = useMemo(() => {
        console.log("Calculating Total...");
        return price * quantity;
    }, [price, quantity]);

    return (
        <div>
            <div className="container">
                <div className="row">
                    <div className="col-md-6">

                        <h2>Product Details</h2>

                        <h3>Price: {price}</h3>
                        <h3>Quantity: {quantity}</h3>

                        <h1>Total: {total}</h1>

                        <button
                            className="btn btn-primary me-2"
                            onClick={() => setPrice(price + 10)}
                        >
                            Increase Price
                        </button>

                        <button
                            className="btn btn-warning"
                            onClick={() => setQuantity(quantity + 1)}
                        >
                            Increase Quantity
                        </button>


                        <h3>Counter: {count}</h3>

                        <button
                            className="btn btn-danger"
                            onClick={() => setCount(count + 1)}
                        >
                            Increase Counter
                        </button>
                        <hr />
                        

                    </div>
                </div>
            </div>
        </div>
    );
};
//.
export default UseMemoExample;
