
import React, { useState } from "react";
import "./App.css";

function App() {
  const [digits, setDigits] = useState(
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
  );

  const [draggedIndex, setDraggedIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);

  function handleDragStart(index) {
    setDraggedIndex(index);
  }

  function handleDragOver(e, index) {
    e.preventDefault();
    setDragOverIndex(index);
  }

  function handleDrop(targetIndex) {
    if (draggedIndex === null || draggedIndex === targetIndex) {
      return;
    }

    const updatedDigits = [...digits];

    const removedDigit = updatedDigits.splice(draggedIndex, 1);

    updatedDigits.splice(targetIndex, 0, removedDigit[0]);

    setDigits(updatedDigits);
  }

  function handleDragEnd() {
    setDraggedIndex(null);
    setDragOverIndex(null);
  }

  return (
    <div className="container">
      <h1>Drag & Drop Digits</h1>

      <p>Drag the boxes to reorder the digits 0–9.</p>

      <div className="grid">
        {digits.map((digit, index) => (
          <div
            key={digit}
            className={`digit-box ${
              draggedIndex === index ? "dragging" : ""
            } ${
              dragOverIndex === index ? "drag-over" : ""
            }`}
            draggable={true}
            onDragStart={() => handleDragStart(index)}
            onDragOver={(e) => handleDragOver(e, index)}
            onDrop={() => handleDrop(index)}
            onDragEnd={handleDragEnd}
          >
            {digit}
          </div>
        ))}
      </div>

      <p>Tip: Try recording to make 0123456789 or reverse it!.</p>
    </div>
  );
}

export default App;
