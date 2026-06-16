import "./Banner.css";

export function Banner(){
    return(
        <div className="wrapper">
            <div>
                <h2>Grab Upto 50% Off on <br /> Selected Headphone</h2>
                <button className="banner-btn">Buy Now</button>
            </div>

            <div >
                <img src="./lady-headphone.jpg" alt="" className="banner-img" />
            </div>
        </div>
    )
}