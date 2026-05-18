import Headshot from "../assets/LinkedIn Headshot.jpg";
export default function Home() {
    return (
        <>
            <h1>Sajid Islam Portfolio</h1>
            <p>
                Welcome to my portfolio website. Click around to learn more
                about me, view some of my projects, and send me a message.
            </p>
            <img src={Headshot} width="300"></img>
        </>
    );
}
