const classMapping = {
    "T-shirt/top": { label: "T-shirt / Haut", icon: "👕" },
    "Trouser": { label: "Pantalon", icon: "👖" },
    "Pullover": { label: "Pull-over", icon: "🧶" },
    "Dress": { label: "Robe", icon: "👗" },
    "Coat": { label: "Manteau", icon: "🧥" },
    "Sandal": { label: "Sandale", icon: "👡" },
    "Shirt": { label: "Chemise", icon: "👔" },
    "Sneaker": { label: "Basket", icon: "👟" },
    "Bag": { label: "Sac", icon: "👜" },
    "Ankle boot": { label: "Bottine", icon: "🥾" }
};

function ResultBox({ result }) {
    if (!result) return null;

    const classInfo = classMapping[result.class] || { label: result.class, icon: "📦" };
    const confidencePct = (result.confidence * 100).toFixed(1);

    return (
        <div className="result-card">
            <span className="class-badge">
                {classInfo.icon} {classInfo.label}
            </span>

            <div className="confidence-container">
                <div className="confidence-label">
                    <span>Indice de certitude</span>
                    <span>{confidencePct}%</span>
                </div>
                <div className="progress-bar">
                    <div
                        className="progress-fill"
                        style={{ width: `${confidencePct}%` }}
                    ></div>
                </div>
            </div>
        </div>
    );
}

export default ResultBox;
