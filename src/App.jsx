import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import UserForm from "./components/UserForm";
import Question from "./components/Question";
import Results from "./components/Results";
import { UserProvider } from "./components/UserContext";

// Pertanyaan & jawaban
const questions = [
    {
        question: "What's your favorite color?",
        options: ["Red 🔴", "Blue 🔵", "Green 🟢", "Yellow 🟡"],
    },
    {
        question: "Pick a weekend activity:",
        options: ["Hiking ⛰️", "Swimming 🏊", "Bonfire 🔥", "Skydiving 🪂"],
    },
    {
        question: "Choose an animal:",
        options: ["Dog 🐶", "Cat 🐱", "Eagle 🦅", "Turtle 🐢"],
    },
];

// mapping keywords
const keywords = {
    Fire: "fire",
    Water: "water",
    Earth: "earth",
    Air: "air",
};

// mapping option → element
const elements = {
    "Red 🔴": "Fire",
    "Bonfire 🔥": "Fire",
    "Dog 🐶": "Fire",

    "Blue 🔵": "Water",
    "Swimming 🏊": "Water",
    "Cat 🐱": "Water",

    "Green 🟢": "Earth",
    "Hiking ⛰️": "Earth",
    "Turtle 🐢": "Earth",

    "Yellow 🟡": "Air",
    "Skydiving 🪂": "Air",
    "Eagle 🦅": "Air",
};

export default function App() {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [element, setElement] = useState("");
    const [artwork, setArtwork] = useState(null);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [showResults, setShowResults] = useState(false);

    // fungsi reset
    const resetQuiz = () => {
        setCurrentQuestion(0);
        setScore(0);
        setShowResults(false);
    };

    // handler pilih jawaban
    function handleAnswer(answer) {
        setAnswers([...answers, answer]);
        setCurrentQuestionIndex(currentQuestionIndex + 1);
    }

    // tentukan elemen berdasarkan jawaban
    function determineElement(answers) {
        const counts = {};
        answers.forEach((answer) => {
            const el = elements[answer];
            counts[el] = (counts[el] || 0) + 1;
        });
        return Object.keys(counts).reduce((a, b) =>
            counts[a] > counts[b] ? a : b
        );
    }

    // fetch artwork dari Met Museum API
    async function fetchArtwork(keyword) {
        try {
            const res = await fetch(
                `https://collectionapi.metmuseum.org/public/collection/v1/search?q=${keyword}`
            );
            const data = await res.json();
            if (data.objectIDs && data.objectIDs.length > 0) {
                const artRes = await fetch(
                    `https://collectionapi.metmuseum.org/public/collection/v1/objects/${data.objectIDs[0]}`
                );
                const artData = await artRes.json();
                setArtwork(artData);
            }
        } catch (err) {
            console.error("Error fetching artwork:", err);
        }
    }

    // useEffect → ketika semua pertanyaan selesai
    useEffect(() => {
        if (currentQuestionIndex === questions.length) {
            const selectedElement = determineElement(answers);
            setElement(selectedElement);
            fetchArtwork(keywords[selectedElement]);
        }
    }, [currentQuestionIndex]);

    return (
        <UserProvider>
            <Header onReset={resetQuiz} />
            <Routes>
                <Route path="/" element={<UserForm />} />
                <Route
                    path="/quiz"
                    element={
                        currentQuestionIndex < questions.length ? (
                            <Question
                                question={questions[currentQuestionIndex].question}
                                options={questions[currentQuestionIndex].options}
                                onAnswer={handleAnswer}
                            />
                        ) : (
                            <Results element={element} artwork={artwork} />
                        )
                    }
                />
            </Routes>
        </UserProvider>
    );
}
