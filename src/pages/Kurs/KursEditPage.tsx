import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import { marked } from "marked";
import DOMPurify from "dompurify";
import FileGallery from "../../components/FileGallery";
import MarkdownEditor from "../../components/MarkdownEditor";
import "./KursCreationPage.css"
import { API_BASE_URL } from "../../apiBaseUrl";

export default function KursEditPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState(""); // Markdown-Text
  const [tags, setTags] = useState<string>("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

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
        // Inhalt hier als Markdown behalten
        setContent(decoded || data.content || "");

        setTitle(data.title || "");
        setDescription(data.description || "");
        setTags((data.tags || []).join(", "));
      } catch (err: any) {
        setError(err.message || "Fehler beim Laden des Kurses.");
      } finally {
        setLoading(false);
      }
    };

    fetchKurs();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const token = localStorage.getItem("token");
    try {
      // Markdown in HTML konvertieren und sanitisieren, um HTML im Backend zu speichern
      const rawHtml = marked(content);
      const sanitizedHtml = DOMPurify.sanitize(rawHtml);

      const payload = {
        title,
        description,
        content: sanitizedHtml,
        tags: tags.split(",").map((t) => t.trim()).filter((t) => t.length > 0),
      };

      const res = await fetch(`${API_BASE_URL}/course/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Fehler beim Speichern.");
      }

      navigate(`/kurs/${id}`);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Lädt Kursdaten…</p>;
  if (error) return <p className="error">Fehler: {error}</p>;

  return (
    <Layout>
      <div className="kurs-edit-wrapper">
        <h1>Kurs bearbeiten</h1>
        <form onSubmit={handleSubmit} className="kurs-edit-form">
          <label>
            Titel:
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </label>

          <label>
            Kurzbeschreibung:
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
            />
          </label>

          <label>
            Inhalt (Markdown):
            <FileGallery
                    onInsertMarkdown={(snippet) => {
                        setContent((prev) => prev + "\n" + snippet);
                    }}
                />
                <MarkdownEditor
                    markdownInput={content}
                    setMarkdownInput={setContent}
                />
            {/* <div style={{ display: "flex", gap: "1rem" }}>
              
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={15}
                style={{ flex: 1, fontFamily: "monospace" }}
                required
              />
              
              <div
                style={{
                  flex: 1,
                  border: "1px solid #ccc",
                  padding: "1rem",
                  overflowY: "auto",
                  maxHeight: "300px",
                  backgroundColor: "#f9f9f9",
                }}
                dangerouslySetInnerHTML={{ __html: renderedHtml }}
              />
            </div> */}
          </label>

          <label>
            Tags (Komma-getrennt):
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
            />
          </label>

          <button type="submit" disabled={saving}>
            {saving ? "Speichert…" : "Speichern"}
          </button>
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
