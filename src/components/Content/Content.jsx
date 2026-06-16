import React, {useState} from "react";
import "./Content.css";



function HeadphoneDropdown(){

    const [isOpen, setIsOpen] = useState(false);

    function DropdownClick(){
        setIsOpen(!isOpen)
    };

    return(

        <div>
            <button className="filter-btn" onClick={DropdownClick}>Headphone Types <i className="ri-arrow-down-s-line"></i> </button> 

            {isOpen && (
                <div className="head menu">
                    <p>Over head type</p>
                    <p>Inner ear type</p>
                </div>
            )}
        </div>

        
    );
}

function PriceDropdown(){

    const [isOpen, setIsOpen] = useState(false);

    function PriceClick(){
        setIsOpen(!isOpen)
    };

    return(

        <div>
            <button className="filter-btn" onClick={PriceClick}>Price <i className="ri-arrow-down-s-line"></i> </button> 

            {isOpen && (
                <div className="price menu">
                    <p>$230</p>
                    <p>$300</p>
                </div>
            )}
        </div>

        
    );
};


function ReviewDropdown(){

    const [isOpen, setIsOpen] = useState(false);

    function ReviewClick(){
        setIsOpen(!isOpen)
    };

    return(

        <div>
            <button className="filter-btn" onClick={ReviewClick}>Review <i className="ri-arrow-down-s-line"></i> </button> 

            {isOpen && (
                <div className="review menu">
                    <p>Great sound</p>
                    <p>Best purchase</p>
                </div>
            )}
        </div>

        
    );
};


function ColorDropdown(){

    const [isOpen, setIsOpen] = useState(false);

    function ColorClick(){
        setIsOpen(!isOpen)
    };

    return(

        <div>
            <button className="filter-btn" onClick={ColorClick}>Color <i className="ri-arrow-down-s-line"></i> </button> 

            {isOpen && (
                <div className="color menu">
                    <p>Red</p>
                    <p>Yellow</p>
                </div>
            )}
        </div>

        
    );
}; 


function MaterialDropdown(){

    const [isOpen, setIsOpen] = useState(false);

    function MaterialClick(){
        setIsOpen(!isOpen)
    };

    return(

        <div>
            <button className="filter-btn" onClick={MaterialClick}>Material <i className="ri-arrow-down-s-line"></i> </button> 

            {isOpen && (
                <div className="material menu">
                    <p>cotton</p>
                    <p>Silicon</p>
                </div>
            )}
        </div>

        
    );
};


function OfferDropdown(){

    const [isOpen, setIsOpen] = useState(false);

    function OfferClick(){
        setIsOpen(!isOpen)
    };

    return(

        <div>
            <button className="filter-btn" onClick={OfferClick}>Offer <i className="ri-arrow-down-s-line"></i> </button> 

            {isOpen && (
                <div className="offer menu">
                    <p>best price</p>
                    <p>black friday</p>
                </div>
            )}
        </div>

        
    );
}
function AllfiltersDropdown(){

    const [isOpen, setIsOpen] = useState(false);

    function AllClick(){
        setIsOpen(!isOpen)
    };

    return(

        <div>
            <button className="filter-btn" onClick={AllClick}>All Filters <i className="ri-arrow-down-s-line"></i> </button> 

            {isOpen && (
                <div className="all menu">
                    <p>Type</p>
                    <p>Price</p>
                </div>
            )}
        </div>

        
    );
};
function SortDropdown(){

    const [isOpen, setIsOpen] = useState(false);

    function SortClick(){
        setIsOpen(!isOpen)
    };

    return(

        <div>
            <button className="filter-btn" onClick={SortClick}>Sort by <i className="ri-arrow-down-s-line"></i> </button> 

            {isOpen && (
                <div className="sort menu">
                    <p>Type</p>
                    <p>Price</p>
                </div>
            )}
        </div>

        
    );
};


function StarRating(props) {
  return (
    <div className="star-rating">
      <span className={1 <= props.rating ? "star filled" : "star"}>★</span>
      <span className={2 <= props.rating ? "star filled" : "star"}>★</span>
      <span className={3 <= props.rating ? "star filled" : "star"}>★</span>
      <span className={4 <= props.rating ? "star filled" : "star"}>★</span>
      <span className={5 <= props.rating ? "star filled" : "star"}>★</span>
    </div>
  );
}

function ProductCard(props){
    return(

        <div>
            <div className="pdt-wrap">
                <div className="img-wrap">
                    <i  class="ri-heart-line"></i>
                    <img src={props.image} alt=""  className="pdt-img" />
                </div>
                <div className="pdt-info">
                    <h2>{props.name}</h2>
                    <span>{props.price}</span>
                </div>

                <p>{props.description}</p>

                <div className="rating">
                    < StarRating rating = {props.rating} />
                    <span className="rev-count">({props.reviews})</span>
                </div>

                <button className={props.featured ? "add-to-cart-btn featured" : "add-to-cart-btn"}> Add to Cart
                </button>
            </div>

        </div>
    );
}







export function Content(){
    return(
        <div className="content">
            <div className="dropdowns">
                <HeadphoneDropdown />
                <PriceDropdown />
                <ReviewDropdown />
                <ColorDropdown />
                <MaterialDropdown />
                <OfferDropdown />
                <AllfiltersDropdown />
                <SortDropdown />
            </div>
            <div className="pdt-section">
                <h2 className="section-title">Headphones For You!</h2>


                <div className="pdt-card">
                    <ProductCard 
                    image = "./headphone1.jpg" 
                    name = "Wireless Earbuds, IPX8"
                    price="$89.00"
                    description="Organic Cotton, fairtrade certified"
                    rating={4}
                    reviews={121}
                    />


                    <ProductCard
                    image="./headphone2.jpg"
                    name="AirPods Max"
                    price="$559.00"
                    description="A perfect balance of high-fidelity audio"
                    rating={4}
                    reviews={121}
                    featured={true}
                    />

                    <ProductCard
                    image="./headphone3.jpg"
                    name="Bose BT Earphones"
                    price="$289.00"
                    description="Table with air purifier, stained veneer/black"
                    rating={4}
                    reviews={121}
                    />

                    <ProductCard
                    image="./headphone4.jpg"
                    name="VIVEFOX Headphones"
                    price="$39.00"
                    description="Wired Stereo Headsets With Mic"
                    rating={4}
                    reviews={121}
                    />
                </div>


            </div>
        </div>
    ); 
}




