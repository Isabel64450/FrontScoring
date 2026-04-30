type Props = {
  features: { name: string; value: number }[];
};

const IMPORTANT_FEATURES = [
  "CODE_GENDER",
  "CNT_CHILDREN",
  "AMT_CREDIT",
  "NAME_CONTRACT_TYPE",
  "AMT_INCOME_TOTAL",
  "AMT_ANNUITY",
  "DAYS_EMPLOYED",
  "OCCUPATION_TYPE",
  "EXT_SOURCE_1",
  "EXT_SOURCE_2",
  "EXT_SOURCE_3",
  "NAME_EDUCATION_TYPE",
  "NAME_FAMILY_STATUS"
];

const formatName = (name: string) => {
  const map: Record<string, string> = {
  NAME_CONTRACT_TYPE: "Contract Type",
  CODE_GENDER: "Gender",
  CNT_CHILDREN: "Number of Children",
  AMT_CREDIT: "Credit Amount",
  AMT_INCOME_TOTAL: "Annual Income",
  AMT_ANNUITY: "Loan Annuity",
  DAYS_EMPLOYED: "Employment Duration",
  OCCUPATION_TYPE: "Occupation Type",
  EXT_SOURCE_1: "External Credit Score 1",
  EXT_SOURCE_2: "External Credit Score 2",
  EXT_SOURCE_3: "External Credit Score 3",
  NAME_EDUCATION_TYPE: "Education Level",
  NAME_FAMILY_STATUS: "Family Status"
  };

  return map[name] || name;
};





export default function FeatureList({ features }: Props) {


 if (!features || features.length === 0) {
    return <p>No feature data available</p>;
  }

const filteredFeatures = features.filter(f =>
    IMPORTANT_FEATURES.includes(f.name)
  );


  const sortedFeatures = [...filteredFeatures].sort(
    (a, b) => Math.abs(b.value) - Math.abs(a.value)
  );


  const topFeatures = sortedFeatures.slice(0, 13);

 
  const maxValue =
    Math.max(...topFeatures.map(f => Math.abs(f.value)), 0.001);

  const VISUAL_BOOST = 1000;
  


  
     return (
    <div style={{ marginTop: 20 }}>
      <h2>Main Factors</h2>

      {topFeatures.map((f, index) => {
        const absValue = Math.abs(f.value);

        const width = Math.min(
          (absValue * VISUAL_BOOST / maxValue) * 100,
          100
        );

        const increasesRisk = f.value > 0;

        return (
          <div key={index} style={{ marginBottom: 14 }}>
            {/* header */}
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontWeight: 500 }}>
                {formatName(f.name)}
              </span>

              <span style={{ fontSize: 12, opacity: 0.7 }}>
                {f.value.toFixed(5)}
              </span>
            </div>

           
            <div
              style={{
                height: 10,
                background: "#eee",
                borderRadius: 6,
                overflow: "hidden",
                marginTop: 4
              }}
            >
              <div
                style={{
                  width: `${width}%`,
                  height: "100%",
                  background: increasesRisk ? "#e74c3c" : "#2ecc71",
                  transition: "0.3s ease"
                }}
              />
            </div>

         
            <small
              style={{
                color: increasesRisk ? "#e74c3c" : "#2ecc71"
              }}
            >
              {increasesRisk ? "increases risk" : "reduces risk"}
            </small>
          </div>
        );
      })}
    </div>
  );
}