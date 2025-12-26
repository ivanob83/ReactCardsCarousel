interface CardProps {
    title: string;
    description: string;
    buttonText?: string;
}

function Card({ title, description, buttonText = "Click Me" }: CardProps) {
    return (
        <div className="card">
            <div className="card-body">
                <h5 className="card-title">{title}</h5>
                <p className="card-text">{description}</p>
                <button className="btn btn-primary">{buttonText}</button>
            </div>
        </div>
    );
}

export default Card;
