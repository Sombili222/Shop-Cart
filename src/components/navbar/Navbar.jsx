import "./Navbar.css";


export function Navbar(){
    return(
        <nav className="navbar">
            <div className="logo">
                <div >
                    <img src="./lady-headphone.jpg" alt="" className="img" />
                </div>
                <span>Shop Cart</span>
            </div>
            <ul>
                <li><a href="#">Categories <i className="ri-arrow-down-s-line"></i></a></li>
                <li><a href="#">Deals</a></li>
                <li><a href="#">What's New</a></li>
                <li><a href="#">Delivery</a></li>
            </ul>

            <div className="search">
                <input type="text" placeholder="Search Product " className="search-input"/>
                <i className="ri-search-line"></i> 
            </div>

            <div className="btns">
                <button className="action">
                    <i  className="ri-user-line"></i>
                    <span>Account</span>
                </button>
                <button className="action">
                    <i className="ri-shopping-cart-line"></i>
                    <span>Cart</span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;