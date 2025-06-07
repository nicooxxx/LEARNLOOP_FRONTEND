
import DOMPurify from "dompurify";
import { marked } from "marked";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function KursDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [kurs, setKurs] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchKurs = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await fetch(`/api/course/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) {
          throw new Error(`Status ${res.status}`);
        }
        const data: any = await res.json();
        setKurs(data);
      } catch (err) {
        console.error("Fehler beim Laden des Kurs:", err);
        setError("Der Kurs konnte nicht geladen werden.");
      } finally {
        setLoading(false);
      }
    };

    fetchKurs();
  }, [id]);
  if (loading) return <p style={{ textAlign: "center" }}>Lädt…</p>;
  if (error)
    return <p style={{ textAlign: "center", color: "red" }}>{error}</p>;

  console.log("Kurs-Content (Frontend):", decodeHtml(kurs.content));

  return (
    <div
      style={{
        maxWidth: "800px",
        wordWrap: "break-word",
        overflowWrap: "break-word",
        whiteSpace: "pre-wrap",
        padding: "2rem",
        margin: "0 auto",
      }}
    >
      <>
        <h1 style={{ textAlign: "center" }}>{kurs.title}</h1>
        <div
          dangerouslySetInnerHTML={{
            __html: DOMPurify.sanitize(decodeHtml(kurs.content)),
          }}
        />
      </>
    </div>
  );
}

// Hilfsfuktion zum dekodieren
function decodeHtml(html: string) {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}
