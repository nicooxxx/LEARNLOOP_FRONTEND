import React from "react";
import { API_BASE_URL } from "../../apiBaseUrl";

export default function TokenTestPage() {
  const handleTestToken = async () => {
    const token = localStorage.getItem("token");
	console.log("Token in Frontend:", token);

    const response = await fetch(`${API_BASE_URL}/quiz/all`, {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`,
      },
    });

    const text = await response.text();
    console.log("Status:", response.status);
    console.log("Response:", text);
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Token Test Page</h1>
      <button onClick={handleTestToken}>Token testen</button>
    </div>
  );
}
