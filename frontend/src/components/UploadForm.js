import { useState } from "react";

function UploadForm({ setResult }) {
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
            setPreview(URL.createObjectURL(selectedFile));
            setResult(null);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file) return alert("Choisis une image");

        setLoading(true);
        const formData = new FormData();
        formData.append("file", file);

        try {
            const response = await fetch("http://127.0.0.1:5000/predict", {
                method: "POST",
                body: formData
            });
            const data = await response.json();
            setResult(data);
        } catch (error) {
            alert("Erreur lors de la connexion au serveur");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="upload-area" onClick={() => document.getElementById('file-input').click()}>
                {preview ? (
                    <img src={preview} alt="Preview" className="preview-img" />
                ) : (
                    <div style={{ padding: '20px', color: '#94a3b8' }}>
                        <span style={{ fontSize: '3rem' }}>📁</span>
                        <p>Cliquez pour choisir une image</p>
                    </div>
                )}
                <input
                    id="file-input"
                    type="file"
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                    accept="image/*"
                />
            </div>

            <button type="submit" className="predict-btn" disabled={loading}>
                {loading ? "Calcul en cours..." : "Lancer la Prédiction"}
            </button>
        </form>
    );
}

export default UploadForm;
