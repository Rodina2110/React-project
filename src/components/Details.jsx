import { data } from "../data"; 
import { useParams } from "react-router-dom";

export default function Details() {
    let { id } = useParams();
    const product = data.find((product) => product.id === Number(id));

    return (
        <div className="container mt-5 mb-5">
            <div className="card shadow-lg border-0">
                <div className="card-header bg-primary text-white">
                    <h1 className="text-center">Product Details</h1>
                </div>
                <div className="card-body">
                    <h5 className="card-title fw-bold text-primary">{product.name}</h5>
                    <p className="card-text text-muted">{product.description}</p>
                    <p className="card-text fs-5 fw-semibold">Price: $ {product.price.toFixed(2)}</p>
                    <div className="d-grid gap-2">
                        <a className="btn btn-outline-primary" href={`/products`}>Go back</a>
                    </div>
                </div>
            </div>
        </div>
    );
}
