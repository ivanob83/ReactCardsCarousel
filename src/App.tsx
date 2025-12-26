import "./App.css";
import Carousel from "./components/Carousel";

function App() {
    const cardsData = [
        {
            id: 1,
            title: "Card 1",
            description: "This is the first card in the carousel.",
            buttonText: "Learn More",
        },
        {
            id: 2,
            title: "Card 2",
            description: "This is the second card in the carousel.",
            buttonText: "Learn More",
        },
        {
            id: 3,
            title: "Card 3",
            description: "This is the third card in the carousel.",
            buttonText: "Learn More",
        },
        {
            id: 4,
            title: "Card 4",
            description: "This is the fourth card in the carousel.",
            buttonText: "Learn More",
        },
        {
            id: 5,
            title: "Card 5",
            description: "This is the fifth card in the carousel.",
            buttonText: "Learn More",
        },
    ];

    return (
        <div className="content-container">
            <div className="content">
                <Carousel cards={cardsData} />
            </div>
        </div>
    );
}

export default App;
