import React, { useEffect, useState } from "react";

const images = ["img1", "img2", "img3", "img4", "img5"];

function App() {
  const [tiles, setTiles] = useState([]);
  const [selected, setSelected] = useState([]);
  const [showVerify, setShowVerify] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const [message, setMessage] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState("");

  // Generate tiles on load / reset
  useEffect(() => {
    generateTiles();
  }, []);

  const generateTiles = () => {
    const randomIndex = Math.floor(Math.random() * images.length);
    const duplicateImage = images[randomIndex];

    const temp = [...images, duplicateImage];

    // Shuffle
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

    // Prevent double click on same image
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
    <div>
      {/* State 1 message */}
      {selected.length === 0 && (
        <h3 id="h">
          Please click on the identical tiles to verify that you are not a robot.
        </h3>
      )}

      {/* Images */}
      <div style={{ display: "flex", gap: "10px" }}>
        {tiles.map((img, index) => (
          <img
            key={index}
            className={img}
            alt={img}
            onClick={() => handleClick(img, index)}
            style={{
              border: selected.find((s) => s.index === index)
                ? "3px solid blue"
                : "none",
              cursor: "pointer",
            }}
          />
        ))}
      </div>

      {/* Error state (max 2 clicks) */}
      {error && (
        <p style={{ color: "red" }}>
          {error}
        </p>
      )}

      {/* Reset Button */}
      {showReset && (
        <button id="reset" onClick={handleReset}>
          Reset
        </button>
      )}

      {/* Verify Button */}
      {showVerify && !verifying && (
        <button id="verify" onClick={handleVerify}>
          Verify
        </button>
      )}

      {/* Verifying */}
      {verifying && <p>Verifying...</p>}

      {/* Result */}
      {message && (
        <p id="para">{message}</p>
      )}
    </div>
  );
}

export default App;