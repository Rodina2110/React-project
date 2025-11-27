export default function Navbar() {
    return (
        <>
            <nav class="navbar navbar-expand-md text-light" style={{ backgroundColor: "#000814" }}>
                <div class="container-fluid">
                    <a class="navbar-brand text-light" href="/">Berimbolo</a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="navbarNav">
                        <ul class="navbar-nav container d-flex justify-content-end">
                            <li class="nav-item ">
                                <a class="nav-link text-light active" aria-current="page" href="/">Home</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link text-light" href="/#services">Services</a>
                            </li>
                            <li class="nav-item">
                                <a class="nav-link text-light" href="/#contactus">Contact us</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </>
    )
}