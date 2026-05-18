import { useState } from "react";
export default function ContactForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Submitting Name: ${name}`);
    };

    return (
        <form className="contact-form" onSubmit={handleSubmit}>
            <label>
                Name:
                <input
                    type="text"
                    value={name}
                    placeholder="Enter name here"
                    onChange={(e) => setName(e.target.value)}
                />
            </label>
            <label>
                Email:
                <input
                    type="text"
                    value={email}
                    placeholder="Enter email here"
                    onChange={(e) => setEmail(e.target.value)}
                />
            </label>
            <label>
                Message:
                <input
                    type="text"
                    value={message}
                    placeholder="Enter message here"
                    onChange={(e) => setMessage(e.target.value)}
                />
            </label>
            <button type="submit">Submit</button>
        </form>
    );
}
