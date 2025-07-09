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
import { API_BASE_URL } from "../../apiBaseUrl";

export default function LiveMarkdown() {
    const [activeTab, setActiveTab] = useState(0); // 0 = Deatils, 1 = Editor
    const [markdownInput, setMarkdownInput] = useState<string>("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [isPublished, setIsPublished] = useState(false);
    const [tags, setTags] = useState<string[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        const saveDraftBeforeUnload = (e: BeforeUnloadEvent) => {
            // Hier nur asynchronen Upload triggern, falls nötig
            // Vorsicht: Fetch/async in beforeunload hat Einschränkungen
            // Am besten localStorage als Backup nutzen und beim Laden ggf. sync mit Server

            localStorage.setItem(
                "kurs-entwurf",
                JSON.stringify({
                    title,
                    description,
                    markdownInput,
                })
            );

            // Falls du unbedingt serverseitig speichern willst:
            // e.preventDefault();
            // handleSave(false);
            // e.returnValue = "";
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

        const payload = {
            title,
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

        const payload = {
            title,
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
            <h2>Kurs erstellen</h2>

            {/* Tabs */}
            <div className="tab-header">
                <button
                    className={activeTab === 0 ? "tab-active" : ""}
                    onClick={() => setActiveTab(0)}
                >
                    Details
                </button>
                <button
                    className={activeTab === 1 ? "tab-active" : ""}
                    onClick={() => setActiveTab(1)}
                >
                    Zum Editor
                </button>
            </div>
            <form className="cours-form" onSubmit={handleSubmit}>
                {activeTab === 0 && (
                    <div>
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

                        <input
                            type="text"
                            placeholder="Tags (Komma getrennt)"
                            className="input-field-titel"
                            value={tags.join(", ")}
                            onChange={(e) =>
                                setTags(
                                    e.target.value
                                        .split(",")
                                        .map((t) => t.trim())
                                        .filter(Boolean)
                                )
                            }
                        />
                    </div>
                )}
                {activeTab === 1 && (
                    <div>
                        <FileGallery
                            onInsertMarkdown={(snippet) => {
                                setMarkdownInput(
                                    (prev) => prev + "\n" + snippet
                                );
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
                                className="file-upload-label draft-button"
                            >
                                Entwurf speichern
                            </button>
                            <button
                                type="button"
                                onClick={() => handleSave(true)}
                                className="file-upload-label publish-button"
                            >
                                Veröffentlichen
                            </button>
                        </div>
                    </div>
                )}
            </form>
        </Layout>
    );
}
