import "../App.css";
const Cart=(props:any)=>{
    return(
        <div className="cart-name">
            <div>
                <img src={props.data.image} alt="dress"/>
            </div>
            <div>
                <h3>{props.data.title}</h3>
                <p>{props.data.size}</p>
                <div className="prices">
                    <span>{props.data.price}</span>
                    <button>Buy now</button>
                </div>

            </div>
        </div>
    )
}
export default Cart;