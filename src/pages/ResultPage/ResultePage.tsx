import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function QuizResultPage() {
    const { id } = useParams<{ id: string }>();
    const [result, setResult] = useState<null | {
        score: number;
        totalQuestions: number;
        percentage: number;
        awardedXP: number;
    }>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchResult = async () => {
            const token = localStorage.getItem("token");
            try {
                const res = await fetch(`/api/quiz/${id}/attempt`, {
                    headers: { Authorization: `Bearer ${token}` },
                });

                if (!res.ok) throw new Error(`Status ${res.status}`);
                const data = await res.json();
                setResult({
                    score: data.score,
                    totalQuestions: data.totalQuestions,
                    percentage: data.percentage,
                    awardedXP: data.awardedXP,
                });
            } catch (err) {
                console.error("Fehler beim Laden der Ergebnisse:", err);
                setError("Ergebnis konnte nicht geladen werden.");
            }
        };

        fetchResult();
    }, [id]);

    if (error) return <p style={{ color: "red" }}>{error}</p>;
    if (!result) return <p>Lädt…</p>;

    return (
        <div className="quiz-result">
            <h2>Dein Ergebnis</h2>
            <p>Dein Ergebnis: {result.percentage.toFixed(0)}%</p>
            <p>
                Punkte: {result.score} / {result.totalQuestions}
            </p>
            <p>Erhaltene XP: {result.awardedXP}</p>
        </div>
    );
}
