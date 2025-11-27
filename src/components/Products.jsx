import { data } from "../data";
export default function Products() {
    
    let products = data.map((product) => {
        return (
            <div key={product.name} className="mb-5 col-sm-6 col-md-4 col-lg-3">
                <div className="card h-100 text-center">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="card-img-top mx-auto d-block"
                        style={{ width: "150px", height: "150px", objectFit: "cover" }}
                    />
                    <div className="card-body">
                        <h5 className="card-title">{product.name}</h5>
                        <p className="card-text">$ {product.price.toFixed(2)}</p>
                        <a className="btn btn-warning" href={`/products/${product.id}`}>Details</a>
                    </div>
                </div>
            </div>
        );
    });

    return (
        <>
            <div>
                <h2 className="text-light text-center m-4">Products</h2>
                <div className="container ">
                    <div className="row justify-content-center g-4">{products}</div>
                </div>
            </div>
        </>
    );
}
