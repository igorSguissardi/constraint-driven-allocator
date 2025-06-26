// TestDrag.js - Draggable test component for drag-and-drop functionality
export default function TestDrag({ id, type }) {
  const handleDragStart = (e) => {
    // Set the data for the drag operation
    e.dataTransfer.setData("testId", id);
    e.dataTransfer.setData("testType", type);
    e.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      className="test"
      draggable="true"
      onDragStart={handleDragStart}
      style={{
        gap: "0.5rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        cursor: "grab"
      }}
    >
      <div
        className="info"
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center"
        }}
      >
        <div style={{ width: "100%" }}>Teste de {type}</div>
      </div>
    </div>
  );
}
