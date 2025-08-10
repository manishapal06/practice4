import React, { useRef, useState } from "react";

export default function App() {
  const inputRef = useRef(null);
  const [focused, setFocused] = useState(false);

  const handleFocusClick = () => {
    if (inputRef.current) {
      inputRef.current.focus();
      inputRef.current.style.backgroundColor = "lightyellow";
      setFocused(true);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Focus Input Example</h1>
      
      <input
        ref={inputRef}
        type="text"
        placeholder="Click button to focus me"
        style={{ padding: "8px", fontSize: "16px" }}
      />
      
      <br /><br />
      
      <button onClick={handleFocusClick} style={{ padding: "8px 16px" }}>
        Focus Input
      </button>
      
      {focused && <p>Focused!</p>}
    </div>
  );
}
