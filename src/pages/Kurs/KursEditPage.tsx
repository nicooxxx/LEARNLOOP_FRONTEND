import React, { useEffect, useState } from "react";
import { marked } from "marked";
import DOMPurify from "dompurify";
import { useNavigate, useParams } from "react-router-dom";
import "react-resizable/css/styles.css";
import "./KursCreationPage.css";
import Layout from "../../components/Layout";
import MarkdownEditor from "../../components/MarkdownEditor";
import FileGallery from "../../components/FileGallery";
import CoverImageUploader from "../../components/CoverImageUploader";
import { API_BASE_URL } from "../../apiBaseUrl";

export default function KursEditPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [markdownInput, setMarkdownInput] = useState<string>("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [coverImage, setCoverImage] = useState("");
    const [isPublished, setIsPublished] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchKurs = async () => {
            const token = localStorage.getItem("token");
            try {
                const res = await fetch(`${API_BASE_URL}/course/${id}`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                if (!res.ok) throw new Error("Kurs konnte nicht geladen werden.");
                const data = await res.json();

                const decoded = decodeHtml(data.content);
                setMarkdownInput(decoded || data.content || "");
                setTitle(data.title || "");
                setDescription(data.description || "");
                setCoverImage(data.coverImage || "");
                setIsPublished(data.isPublished || false);
            } catch (err: any) {
                setError(err.message || "Fehler beim Laden des Kurses.");
            } finally {
                setLoading(false);
            }
        };

        fetchKurs();
    }, [id]);

    const handleSave = async (published: boolean) => {
        const token = localStorage.getItem("token");

        const rawHtml = marked(markdownInput);
        const sanitizedHtml = DOMPurify.sanitize(rawHtml);

        const payload = {
            title,
            coverImage,
            description,
            content: sanitizedHtml,
            isPublished: published,
        };

        try {
            const response = await fetch(`${API_BASE_URL}/course/${id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(payload),
            });

            if (response.ok) {
                alert(
                    published
                        ? "Kurs wurde aktualisiert und veröffentlicht!"
                        : "Entwurf wurde aktualisiert!"
                );
                if (published) {
                    navigate("/kurse");
                }
            } else {
                const errorData = await response.json().catch(() => ({}));
                alert(
                    `Fehler: ${
                        errorData?.error ||
                        response.statusText ||
                        "Unbekannter Fehler"
                    }`
                );
            }
        } catch (error) {
            console.error("Fehler beim Speichern:", error);
            alert("Serverfehler.");
        }
    };

    if (loading) return <p>Lädt Kursdaten…</p>;
    if (error) return <p className="error">Fehler: {error}</p>;

    return (
        <Layout>
            <div className="kurs-edit-wrapper">
                {/* Titel */}
                <h2 className="course-title">Kurs bearbeiten</h2>

                <div className="cover-button-left">
                    <CoverImageUploader
                        value={coverImage}
                        onChange={(url) => {
                            setCoverImage(url);
                        }}
                    />
                </div>

                <form className="kurs-edit-form">
                    <input
                        type="text"
                        placeholder="Titel"
                        className="input-field-titel"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                    <textarea
                        placeholder="Beschreibung"
                        className="input-field-titel"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={4}
                    />

                    <FileGallery
                        onInsertMarkdown={(snippet) => {
                            setMarkdownInput((prev) => prev + "\n" + snippet);
                        }}
                    />
                    <MarkdownEditor
                        markdownInput={markdownInput}
                        setMarkdownInput={setMarkdownInput}
                    />

                    <div className="button-group">
                        <button
                            type="button"
                            onClick={() => handleSave(false)}
                            className="file-upload-label send-button"
                        >
                            Entwurf speichern
                        </button>
                        <button
                            type="button"
                            onClick={() => handleSave(true)}
                            className="file-upload-label send-button"
                        >
                            Veröffentlichen
                        </button>
                    </div>
                </form>
            </div>
        </Layout>
    );
}

function decodeHtml(html: string) {
    const txt = document.createElement("textarea");
    txt.innerHTML = html;
    return txt.value;
}
