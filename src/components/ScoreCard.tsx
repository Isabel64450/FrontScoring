type Props = {
  score: number;
  risk: string;
};

const getRiskColor = (risk: string) => {
  switch (risk.toLowerCase()) {
    case "low":
      return "#2ecc71";
    case "medium":
      return "#f39c12";
    case "high":
      return "#e74c3c";
    default:
      return "#7f8c8d";
  }
};

export default function ScoreCard({ score, risk }: Props) {
  const percent = Math.min(Math.max(score * 100, 0), 100);
  const color = getRiskColor(risk);

  return (
    <div style={styles.card}>
      <h2 style={{ marginBottom: 10, color: "#000" }}>Credit Score</h2>

     
      <div style={styles.circleWrapper}>
        <div
          style={{
            ...styles.circle,
            borderColor: color
          }}
        >
          <span style={{ fontSize: 22, fontWeight: "bold" }}>
            {percent.toFixed(1)}%
          </span>
        </div>
      </div>

   
      <div
        style={{
          ...styles.badge,
          background: color
        }}
      >
        {risk.toUpperCase()}
      </div>

      <p style={{ marginTop: 10, opacity: 0.7,color: "#000" }}>
        Probability of default based on model prediction
      </p>

    
      
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    padding: 24,
    borderRadius: 16,
    background: "#ffffff",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    textAlign: "center",
    maxWidth: 350,
    margin: "20px auto"
  },

  circleWrapper: {
    display: "flex",
    justifyContent: "center",
    margin: "15px 0"
  },

  circle: {
    width: 110,
    height: 110,
    borderRadius: "50%",
    border: "6px solid",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "0.3s ease"
  },

  badge: {
    display: "inline-block",
    padding: "6px 12px",
    borderRadius: 20,
    color: "white",
    fontWeight: 600,
    fontSize: 12,
    marginTop: 10
  },

  buttonRow: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: 20,
    gap: 10
  },

  primaryButton: {
    flex: 1,
    padding: "10px",
    borderRadius: 10,
    border: "none",
    background: "#2ecc71",
    color: "white",
    fontWeight: 600,
    cursor: "pointer"
  },

  secondaryButton: {
    flex: 1,
    padding: "10px",
    borderRadius: 10,
    border: "1px solid #ddd",
    background: "white",
    fontWeight: 600,
    cursor: "pointer"
  }
};