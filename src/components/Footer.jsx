import Logo from "../assets/linkedin logo.jpg";

export default function Footer() {
    return (
        <>
            <footer className="site-footer">
                <a
                    className="linkedin-link"
                    href="https://www.linkedin.com/in/sajid-m-islam/"
                    target="_blank"
                >
                    <span>Connect with me on LinkedIn</span>
                    <img src={Logo} width="40"></img>
                </a>
            </footer>
        </>
    );
}
