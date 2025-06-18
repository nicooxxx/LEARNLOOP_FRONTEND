import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";

export default function KursEditPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // States für Kursdaten
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState<string>(""); // Komma-getrennte Tags

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchKurs = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await fetch(`/api/course/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Kurs konnte nicht geladen werden.");
        const data = await res.json();

        setTitle(data.title || "");
        setDescription(data.description || "");
        setContent(data.content || "");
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
      const res = await fetch(`/api/course/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          description,
          content,
          tags: tags.split(",").map(t => t.trim()).filter(t => t.length > 0),
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Fehler beim Speichern.");
      }

      // Nach erfolgreichem Speichern zurück zur Detailseite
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
              onChange={e => setTitle(e.target.value)}
              required
            />
          </label>

          <label>
            Kurzbeschreibung:
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              rows={3}
            />
          </label>

          <label>
            Inhalt (Markdown):
            <textarea
              value={content}
              onChange={e => setContent(e.target.value)}
              rows={10}
              required
            />
          </label>

          <label>
            Tags (Komma-getrennt):
            <input
              type="text"
              value={tags}
              onChange={e => setTags(e.target.value)}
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
