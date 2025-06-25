/*import DOMPurify from "dompurify";
import { marked } from "marked";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import "./KursDetailPage.css";

export default function KursDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [kurs, setKurs] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  

  const userJson = localStorage.getItem("user");
  const currentUser = userJson ? JSON.parse(userJson) : null;
  const isAuthorOrAdmin = currentUser && (currentUser.userId === kurs.author._id || currentUser.admin);
  const isAuthor = currentUser?._id === kurs?.author?._id;

  useEffect(() => {
    const fetchKurs = async () => {
      const token = localStorage.getItem("token");
      try {
        console.log("Author:" + isAuthor + isAuthorOrAdmin + currentUser + userJson)
        const res = await fetch(`/api/course/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error(`Status ${res.status}`);
        const data: any = await res.json();
        setKurs(data);
      } catch (err) {
        console.error("Fehler beim Laden des Kurses:", err);
        setError("Der Kurs konnte nicht geladen werden.");
      } finally {
        setLoading(false);
      }
    };

    fetchKurs();
  }, [id]);

  if (loading) return <p className="status-text">Lädt…</p>;
  if (error) return <p className="status-text error">{error}</p>;

  const decoded = decodeHtml(kurs.content);
  const htmlContent = DOMPurify.sanitize(marked(decoded));

  return (
    <Layout>
      <div className="kurs-detail-wrapper">
        <button className="zurueck-button kurs-gradient" onClick={() => navigate(-1)}>
          ← Zurück
        </button>

        <h1 className="kurs-detail-title">{kurs.title}</h1>

        {isAuthor && (
          <div className="kurs-detail-buttons">
            <button
              className="bearbeiten-button"
              onClick={() => navigate(`/kurs/edit/${kurs._id}`)}
            >
              ✏️ Bearbeiten
            </button>

            <button
              className="loeschen-button"
              onClick={async () => {
                const confirmDelete = window.confirm("Willst du diesen Kurs wirklich löschen?");
                if (!confirmDelete) return;

                try {
                  const token = localStorage.getItem("token");
                  const res = await fetch(`/api/course/${kurs._id}`, {
                    method: "DELETE",
                    headers: {
                      Authorization: `Bearer ${token}`,
                    },
                  });

                  if (!res.ok) throw new Error("Fehler beim Löschen");

                  alert("Kurs gelöscht");
                  navigate("/kurse");
                } catch (err) {
                  console.error(err);
                  alert("Löschen fehlgeschlagen.");
                }
              }}
            >
              🗑️ Löschen
            </button>

            <button
              className="quiz-erstellen-button"
              onClick={() => navigate(`/quiz-erstellen?courseId=${kurs._id}`)}
            >
              ➕ Quiz erstellen
            </button>
          </div>
        )}


        <div className="kurs-detail-border-gradient">
          <div className="kurs-detail-container">
            <div className="kurs-detail-grid">
              <div className="kurs-detail-left">
                <p><strong>Kurzbeschreibung:</strong></p>
                <p>{kurs.description || kurs.shortDescription || "–"}</p>

                {kurs.media && kurs.media._id && (
                  kurs.media.contentType?.startsWith("video/") ? (
                    <video
                      controls
                      className="kurs-detail-video"
                    >
                      <source
                        src={`/api/media/view/${kurs.media._id}`}
                        type={kurs.media.contentType}
                      />
                      Dein Browser unterstützt dieses Videoformat nicht.
                    </video>
                  ) : (
                    <img
                      src={`/api/media/view/${kurs.media._id}`}
                      alt="Kursbild"
                      className="kurs-detail-image"
                    />
                  )
                )}

                <div
                  className="kurs-markdown-inline"
                  dangerouslySetInnerHTML={{ __html: htmlContent }}
                />
              </div>

              <div className="kurs-detail-right">
                <p><strong>Autor:</strong> {kurs.author?.username || kurs.author || "–"}</p>
                <p><strong>Durchschnittliche Bewertung:</strong> –</p>
                <p><strong>Anzahl Bewertungen:</strong> –</p>
                <p><strong>Medientypen:</strong> –</p>
                <p><strong>Lesedauer:</strong> –</p>
                <p><strong>Verknüpfte Quizze:</strong> –</p>
                <p><strong>Was du nach dem Kurs kannst:</strong> –</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

function decodeHtml(html: string) {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}
*/

import DOMPurify from "dompurify";
import { marked } from "marked";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import "./KursDetailPage.css";

export default function KursDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [kurs, setKurs] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const userJson = localStorage.getItem("user");
  const currentUser = userJson ? JSON.parse(userJson) : null;
  const isAuthorOrAdmin = currentUser && (currentUser.userId === kurs.author._id || currentUser.admin);
  const isAuthor = currentUser?._id === kurs?.author?._id;

  useEffect(() => {
    const fetchKurs = async () => {
      const token = localStorage.getItem("token");
      try {
        console.log("Author:" + isAuthor + isAuthorOrAdmin + currentUser + userJson)
        const res = await fetch(`/api/course/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error(`Status ${res.status}`);
        const data: any = await res.json();
        setKurs(data);
      } catch (err) {
        console.error("Fehler beim Laden des Kurses:", err);
        setError("Der Kurs konnte nicht geladen werden.");
      } finally {
        setLoading(false);
      }
    };

    fetchKurs();
  }, [id]);

  if (loading) return <p className="status-text">Lädt…</p>;
  if (error) return <p className="status-text error">{error}</p>;

  const decoded = decodeHtml(kurs.content);
  const htmlContent = DOMPurify.sanitize(marked(decoded));

  return (
    <Layout>
      <div className="kurs-detail-wrapper">
        <button className="zurueck-button kurs-gradient" onClick={() => navigate(-1)}>
          ← Zurück
        </button>

        <div className="kurs-detail-border-gradient">
          <div className="kurs-detail-container">

            <h1 className="kurs-detail-title">{kurs.title}</h1>

            <div className="kurs-detail-grid">
              <div className="kurs-detail-left">
                <p><strong>Kurzbeschreibung:</strong></p>
                <p>{kurs.description || kurs.shortDescription || "–"}</p>

                {kurs.media && kurs.media._id && (
                  kurs.media.contentType?.startsWith("video/") ? (
                    <video controls className="kurs-detail-video">
                      <source
                        src={`/api/media/view/${kurs.media._id}`}
                        type={kurs.media.contentType}
                      />
                      Dein Browser unterstützt dieses Videoformat nicht.
                    </video>
                  ) : (
                    <img
                      src={`/api/media/view/${kurs.media._id}`}
                      alt="Kursbild"
                      className="kurs-detail-image"
                    />
                  )
                )}

                <div
                  className="kurs-markdown-inline"
                  dangerouslySetInnerHTML={{ __html: htmlContent }}
                />
              </div>

              <div className="kurs-detail-right">
                <p><strong>Autor:</strong> {kurs.author?.username || kurs.author || "–"}</p>
                <p><strong>Durchschnittliche Bewertung:</strong> –</p>
                <p><strong>Anzahl Bewertungen:</strong> –</p>
                <p><strong>Medientypen:</strong> –</p>
                <p><strong>Lesedauer:</strong> –</p>
                <p><strong>Verknüpfte Quizze:</strong> –</p>
                <p><strong>Was du nach dem Kurs kannst:</strong> –</p>
              </div>
            </div>

            {isAuthor && (
              <div className="kurs-detail-buttons kurs-detail-buttons-centered">
                <button
                  className="bearbeiten-button"
                  onClick={() => navigate(`/kurs/edit/${kurs._id}`)}
                >
                  ✏️ Bearbeiten
                </button>

                <button
                  className="loeschen-button"
                  onClick={async () => {
                    const confirmDelete = window.confirm("Willst du diesen Kurs wirklich löschen?");
                    if (!confirmDelete) return;

                    try {
                      const token = localStorage.getItem("token");
                      const res = await fetch(`/api/course/${kurs._id}`, {
                        method: "DELETE",
                        headers: {
                          Authorization: `Bearer ${token}`,
                        },
                      });

                      if (!res.ok) throw new Error("Fehler beim Löschen");

                      alert("Kurs gelöscht");
                      navigate("/kurse");
                    } catch (err) {
                      console.error(err);
                      alert("Löschen fehlgeschlagen.");
                    }
                  }}
                >
                  🗑️ Löschen
                </button>

                <button
                  className="quiz-erstellen-button"
                  onClick={() => navigate(`/quiz-erstellen?courseId=${kurs._id}`)}
                >
                  ➕ Quiz erstellen
                </button>
              </div>
            )}

          </div>
        </div>
      </div>
    </Layout>
  );
}

function decodeHtml(html: string) {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}
