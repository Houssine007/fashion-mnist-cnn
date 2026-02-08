import UploadForm from "./components/UploadForm";
import ResultBox from "./components/ResultBox";
import { useState } from "react";

function App() {
    const [result, setResult] = useState(null);

    return (
        <main className="main-layout">
            <section className="hero-content">
                <h1>L'IA au service de la Mode.</h1>
                <p>
                    Analysez instantanément vos articles de mode grâce à notre réseau de neurones
                    convolutionnel (CNN). Importez une image et laissez l'IA identifier le type
                    de vêtement avec précision.
                </p>

                <div className="features-grid">
                    <div className="feature-item">
                        <span className="feature-icon">🔍</span>
                        <h3>Multi-catégories</h3>
                        <p>Identifie 10 types de vêtements (Hauts, Robes, Chaussures, Sacs...)</p>
                    </div>
                    <div className="feature-item">
                        <span className="feature-icon">⚡</span>
                        <h3>Prédiction Rapide</h3>
                        <p>Résultat en moins d'une seconde grâce à l'optimisation TensorFlow.</p>
                    </div>
                    <div className="feature-item">
                        <span className="feature-icon">📉</span>
                        <h3>Confiance IA</h3>
                        <p>Visualisez l'indice de certitude de l'algorithme pour chaque prédiction.</p>
                    </div>
                    <div className="feature-item">
                        <span className="feature-icon">🛠️</span>
                        <h3>Deep Learning</h3>
                        <p>Entraîné sur le dataset Fashion-MNIST pour une précision maximale.</p>
                    </div>
                </div>
            </section>

            <section className="app-card">
                <UploadForm setResult={setResult} />
                <ResultBox result={result} />
            </section>
        </main>
    );
}

export default App;
