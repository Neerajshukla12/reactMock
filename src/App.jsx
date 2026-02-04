import React, { useEffect, useState } from "react";

const images = [
  "https://picsum.photos/200?random=1",
  "https://picsum.photos/200?random=2",
  "https://picsum.photos/200?random=3",
  "https://picsum.photos/200?random=4",
  "https://picsum.photos/200?random=5"
];

function App() {
  const [tiles, setTiles] = useState([]);
  const [selected, setSelected] = useState([]);
  const [showVerify, setShowVerify] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const [message, setMessage] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    generateTiles();
  }, []);

  const generateTiles = () => {
    // pick random image to duplicate
    const randomIndex = Math.floor(Math.random() * images.length);
    const duplicateImage = images[randomIndex];

    // total 6 tiles (5 + 1 duplicate)
    const temp = [...images, duplicateImage];

    // shuffle (Fisher-Yates)
    for (let i = temp.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [temp[i], temp[j]] = [temp[j], temp[i]];
    }

    setTiles(temp);
    setSelected([]);
    setShowVerify(false);
    setShowReset(false);
    setMessage("");
    setVerifying(false);
    setError("");
  };

  const handleClick = (img, index) => {
    if (verifying) return;

    // same tile dobara select na ho
    if (selected.find((item) => item.index === index)) return;

    if (selected.length === 2) {
      setError("You can select max two images");
      return;
    }

    const newSelected = [...selected, { img, index }];
    setSelected(newSelected);
    setShowReset(true);
    setError("");

    if (newSelected.length === 2) {
      setShowVerify(true);
    }
  };

  const handleVerify = () => {
    setVerifying(true);
    setShowVerify(false);

    setTimeout(() => {
      if (selected[0].img === selected[1].img) {
        setMessage("You are a human. Congratulations!");
      } else {
        setMessage(
          "We can't verify you as a human. You selected the non-identical tiles."
        );
      }
      setVerifying(false);
    }, 2000);
  };

  const handleReset = () => {
    generateTiles();
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      {selected.length === 0 && (
        <h3 id="h">
          Please click on the identical tiles to verify that you are not a robot.
        </h3>
      )}

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {tiles.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`tile-${index}`}
            onClick={() => handleClick(img, index)}
            style={{
              width: "150px",
              height: "150px",
              objectFit: "cover",
              border: selected.find((s) => s.index === index)
                ? "4px solid blue"
                : "2px solid #ccc",
              cursor: "pointer",
            }}
          />
        ))}
      </div>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {showReset && (
        <button id="reset" onClick={handleReset} style={{ marginRight: "10px" }}>
          Reset
        </button>
      )}

      {showVerify && !verifying && (
        <button id="verify" onClick={handleVerify}>
          Verify
        </button>
      )}

      {verifying && <p>Verifying...</p>}

      {message && <p id="para">{message}</p>}
    </div>
  );
}

export default App;
