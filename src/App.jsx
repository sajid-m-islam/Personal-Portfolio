import { NavLink, Outlet } from "react-router-dom";
import "./App.css";
import "./styles.css";
import Footer from "./components/Footer.jsx";

function App() {
    return (
        <>
            <div className="app-shell">
                <div className="page-wrap">
                    <div>
                        <nav className="site-nav">
                            <button>
                                <NavLink to="/">Home</NavLink>
                            </button>
                            <button>
                                <NavLink to="/about">About</NavLink>
                            </button>
                            <button>
                                <NavLink to="/contact">Contact</NavLink>
                            </button>
                            <button>
                                <NavLink to="/projects">Projects</NavLink>
                            </button>
                        </nav>
                    </div>
                    <Outlet />
                </div>
                <Footer />
            </div>
        </>
    );
}

export default App;
