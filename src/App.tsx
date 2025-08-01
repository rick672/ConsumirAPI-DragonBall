import { useState, useEffect } from "react";
import "./App.css";

type DragonBall = {
    id: number;
    name: string;
    ki: string;
    image: string;
};

function App() {
    // const [name, setName] = useState<string>('')
    // const [ki, setKi] = useState<string>('')
    // const [description, setDescription] = useState<string>('')
    // const [image, setImage] = useState<string>('')
    const [characters, setCharacters] = useState<DragonBall[]>([]);

    const API_URL = "https://dragonball-api.com/api/characters";

    useEffect(() => {
        fetch(API_URL)
            .then((res) => res.json())
            .then((data) => {
                setCharacters(data.items);
            });
    });

    return (
        <>
            <div>
                <h1>Dragon Ball</h1>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
                    {characters.map((char) => (
                        <div
                            key={char.id}
                            style={{
                                border: "1px solid gray",
                                padding: "10px",
                                width: "250px",
                            }}
                        >
                            <img
                                src={char.image}
                                alt={char.name}
                                style={{ width: "auto", height: "450px" }}
                            />
                            <h2>{char.name}</h2>
                            <p>
                                <strong>KI:</strong> {char.ki}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

export default App;
