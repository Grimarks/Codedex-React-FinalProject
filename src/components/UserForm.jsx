import React, { useState, useContext } from "react";
import { UserContext } from "./UserContext";
import { useNavigate } from "react-router-dom";

export default function UserForm() {
    const [inputName, setInputName] = useState("");
    const { setName } = useContext(UserContext);
    const navigate = useNavigate();

    function handleSubmit(e) {
        e.preventDefault();
        if (!inputName.trim()) return;
        setName(inputName);
        navigate("/quiz"); // pake react-router navigate
    }

    return (
        <form onSubmit={handleSubmit}>
            <label>
                Enter your name:
                <input
                    type="text"
                    value={inputName}
                    onChange={(e) => setInputName(e.target.value)}
                    placeholder="Your name here..."
                />
            </label>
            <button type="submit">Start Quiz 🚀</button>
        </form>
    );
}
