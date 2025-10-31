import { useState } from "react";
import "./App.css";

function App() {
  const [boxes, setBoxes] = useState<string[]>(Array(10).fill(""));
  const [currentIndex, setCurrentIndex] = useState(0);

  const rows = [
    ["あ", "い", "う", "え", "お"],
    ["か", "き", "く", "け", "こ"],
    ["さ", "し", "す", "せ", "そ"],
    ["た", "ち", "つ", "て", "と"],
    ["な", "に", "ぬ", "ね", "の"],
    ["は", "ひ", "ふ", "へ", "ほ"],
    ["ま", "み", "む", "め", "も"],
    ["や", "ゆ", "よ"],
    ["ら", "り", "る", "れ", "ろ"],
    ["わ", "を", "ん"],
    ["ー", "削除"],
  ];

  const handleClick = (char: string) => {
    if (char === "削除") {
      if (currentIndex > 0) {
        const newBoxes = [...boxes];
        newBoxes[currentIndex - 1] = "";
        setBoxes(newBoxes);
        setCurrentIndex(currentIndex - 1);
      }
      return;
    }

    if (currentIndex < 10) {
      const newBoxes = [...boxes];
      newBoxes[currentIndex] = char;
      setBoxes(newBoxes);
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleReset = () => {
    setBoxes(Array(10).fill(""));
    setCurrentIndex(0);
  };

  return (
    <div className="app">
      {/* ヘッダー */}
      <header className="header">masdle</header>

      {/* 入力マス */}
      <div className="boxes">
        {boxes.map((char, i) => (
          <div key={i} className="box">
            {char}
          </div>
        ))}
      </div>

      {/* ひらがなキーボード */}
      <div className="keyboard">
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className="keyboard-column">
            {row.map((char) => (
              <button key={char} className="key" onClick={() => handleClick(char)}>
                {char}
              </button>
            ))}
          </div>
        ))}
      </div>

      {/* リセットボタン */}
      <button className="reset-button" onClick={handleReset}>
        リセット
      </button>
    </div>
  );
}

export default App;
