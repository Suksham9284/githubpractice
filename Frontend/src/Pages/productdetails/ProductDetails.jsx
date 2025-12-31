import React from "react";
import axios from "axios";
import "./ProductDetails.css";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
function ProductDetails() {
    const [product, setProduct] = useState({
        id: 0,
        image: "",
        title: "",
        rating: {
            rate: 0, count: 0

        },
        category: "",
        description: "",
        price: 0,

    });
    const { id } = useParams();
    useEffect(() => {
        axios
            .get(`https://fakestoreapi.com/products/${id}`)
            .then((res) => {

                setProduct(res.data);
            })
            .catch(() => {
                alert("request is fail");


            });
    }, []);
    return (
        <div className="product-details">

            <div className="productDetailsImage">
                <img
                    src={product.image}
                    width="100%"
                    height={400}
                    alt=""
                />
            </div>
            <div className="productDetailsContent">
                <div className="contentRowColumn-2">
                    <div>
                        <dl>
                            <dt>ID</dt>
                            <dd>{product.id}</dd>
                        </dl>
                    </div>
                    <div>
                        <dl>
                            <dt>Title</dt>
                            <dd>{product.title}</dd>
                        </dl>
                    </div>
                </div>

                <div className="contentRowColumn-2">
                    <div>
                        <dl>
                            <dt>Price</dt>
                            <dd>{product.price}</dd>
                        </dl>
                    </div>
                    <div>
                        <dl>
                            <dt>Category</dt>
                            <dd>{product.category}</dd>
                        </dl>
                    </div>
                </div>

                <div className="contentRowColumn-2">
                    <div>
                        <dl>
                            <dt>Rating</dt>
                            <dd>{product.rate}</dd>
                        </dl>
                    </div>
                    <div>
                        <dl>
                            <dt>Count</dt>
                            <dd>{product.count}</dd>
                        </dl>
                    </div>
                </div>

                <div className="contentRowColumn-1">
                    <dl>
                        <dt>Description</dt>
                        <dd>
                            {product.description}
                        </dd>
                    </dl>
                </div>

                <div className="contentRowButtonColumn-2">
                    <div>
                        <button>Back to Products</button>
                        <button>Add-To-Cart</button>
                    </div>
                </div>
            </div>
        </div >
    );
}

export default ProductDetails;
