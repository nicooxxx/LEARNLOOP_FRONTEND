import React, { useEffect, useState } from "react";
import { marked } from "marked";
import DOMPurify from "dompurify";
import { useNavigate } from "react-router-dom";
import "react-resizable/css/styles.css";
import "./KursCreationPage.css";
//import "./KursCreationPage-neu.css"
import Layout from "../../components/Layout";
import MarkdownEditor from "../../components/MarkdownEditor";
import FileGallery from "../../components/FileGallery";
import CoverImageUploader from "../../components/CoverImageUploader";
import { API_BASE_URL } from "../../apiBaseUrl";

export default function LiveMarkdown() {
    const [markdownInput, setMarkdownInput] = useState<string>("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [coverImage, setCoverImage] = useState("")
    const [isPublished, setIsPublished] = useState(false);
    const navigate = useNavigate();


    useEffect(() => {
        const saveDraftBeforeUnload = (e: BeforeUnloadEvent) => {
            localStorage.setItem(
                "kurs-entwurf",
                JSON.stringify({
                    title,
                    description,
                    markdownInput,
                })
            );
        };

        window.addEventListener("beforeunload", saveDraftBeforeUnload);
        return () => {
            window.removeEventListener("beforeunload", saveDraftBeforeUnload);
        };
    }, [title, description, markdownInput]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const token = localStorage.getItem("token");

        const rawHtml = marked(markdownInput);
        const sanitizedHtml = DOMPurify.sanitize(rawHtml);

        console.log("CoverImage Wert vor Upload:", coverImage);

        const payload = {
            title,
            coverImage,
            description,
            content: sanitizedHtml,
        };

        try {
            console.log("Daten die gesendet werden:", payload);

            const response = await fetch(`${API_BASE_URL}/course`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(payload),
            });

            if (response.ok) {
                alert("Daten erfolgreich hochgeladen!");
                navigate("/kurse");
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
            console.error("Fehler beim Upload:", error);
            alert("Serverfehler.");
        }
    };

    const handleSave = async (published: boolean) => {
        const token = localStorage.getItem("token");

        const rawHtml = marked(markdownInput);
        const sanitizedHtml = DOMPurify.sanitize(rawHtml);

        console.log("CoverImage Wert vor Speichern:", coverImage);

        const payload = {
            title,
            coverImage,
            description,
            content: sanitizedHtml,
            isPublished: published,
        };

        try {
            console.log("Payload wird gesendet:", payload);
            const response = await fetch(`${API_BASE_URL}/course`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(payload),
            });

            if (response.ok) {
                alert(
                    published
                        ? "Kurs veröffentlicht!"
                        : "Entwurf wurde gespeichert!"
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

    return (
        <Layout>
            <div className="kurs-edit-wrapper">
                {/* Titel */}
                <h2 className="course-title">Kurs erstellen</h2>

                <div className="cover-button-left">
                    <CoverImageUploader
                        value={coverImage}
                        onChange={(url) => {
                            console.log("CoverImage gesetzt:", url);
                            setCoverImage(url);
                        }}
                    />
                </div>

                <form className="kurs-edit-form" onSubmit={handleSubmit}>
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
