import { NavLink, Outlet } from "react-router-dom";
import "./App.css";
import "./styles.css";

function App() {
    return (
        <>
            <div>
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
        </>
    );
}

export default App;
