export default function AuroraBackground() {
  return (
    <div className="aurora">
      <div
        className="aurora-blob"
        style={{
          width: 500,
          height: 500,
          top: "-10%",
          left: "-5%",
          background: "#7C3AED",
        }}
      />
      <div
        className="aurora-blob"
        style={{
          width: 450,
          height: 450,
          top: "10%",
          right: "-10%",
          background: "#2563EB",
          animationDelay: "4s",
        }}
      />
      <div
        className="aurora-blob"
        style={{
          width: 400,
          height: 400,
          bottom: "-15%",
          left: "20%",
          background: "#06B6D4",
          animationDelay: "8s",
        }}
      />
    </div>
  );
}
