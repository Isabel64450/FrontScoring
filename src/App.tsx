import { useState, useEffect } from "react";
import { getPrediction } from "./services/api";
import ScoreCard from "./components/ScoreCard";
import FeatureList from "./components/FeaturesList";

type PredictionResponse = {
  base_value: number;
  client_id: number;
  feature_names: string[];
  probability: number;
  risk_level: string;
  score_percent: number;
  shap_values: number[];
};
const styles: Record<string, React.CSSProperties> = {
   page: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f7fa"
  },
  container: {
    display: "flex",
    gap: 12,
    marginTop: 20,
    alignItems: "center"
  },

  select: {
    padding: "10px 14px",
    borderRadius: 10,
    border: "1px solid #ddd",
    fontSize: 14,
    outline: "none",
    cursor: "pointer",
    background: "#fff",
    transition: "0.2s",
  },

  button: {
    padding: "10px 18px",
    borderRadius: 10,
    border: "none",
    background: "#3498db",
    color: "white",
    fontWeight: 600,
    cursor: "pointer",
    transition: "0.2s",
  }
};
function App() {
  const [clients, setClients] = useState<number[]>([]);
  const [selectedClient, setSelectedClient] = useState<number | null>(null);
  const [result, setResult] = useState<PredictionResponse | null>(null);


useEffect(() => {
  const fetchClients = async () => {
    const res = await fetch("http://127.0.0.1:5000/clients");
    const data = await res.json();
    setClients(data);
  };

  fetchClients();
}, []);







  const handlePredict = async () => {
    try{
    if (selectedClient===null) return;
   

    const data = await getPrediction({
      SK_ID_CURR: selectedClient
    });
    setResult(data);
  } catch (error) {
    console.error("API error:", error);
  }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Credit Scoring Dashboard</h1>
      <div style={styles.container}>
  <select
    style={styles.pages}
    onChange={(e) => setSelectedClient(Number(e.target.value))}
  >
    <option value="">Select a client</option>

    {clients.map((id) => (
      <option key={id} value={id}>
        Client {id}
      </option>
    ))}
  </select>

  <button style={styles.button} onClick={handlePredict}>
    Predict Risk
  </button>
</div>

      {result && (
        <>
          <ScoreCard
            score={result.probability}
            risk={result.risk_level}
          />

          <FeatureList
            features={result.shap_values?.map((v: number, i: number) => ({
              name: result.feature_names?.[i] || `Feature ${i}`,
              value: v
            })) ?? []}
          />
        </>
      )}
    </div>
  );
}

export default App;