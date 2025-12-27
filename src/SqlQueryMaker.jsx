import React, { useState } from "react";

function SqlQueryMaker() {
  const [text, setText] = useState("");
  const [query, setQuery] = useState("");

  const generateQuery = () => {
    if (!text) {
      alert("Prompt likho");
      return;
    }

    setQuery(
      "SELECT * FROM users WHERE condition = '" +
      text +
      "';"
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Auto SQL Query Maker</h2>

      <input
        type="text"
        placeholder="Enter prompt"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <br /><br />

      <button onClick={generateQuery}>
        Generate SQL
      </button>

      <pre>{query}</pre>
    </div>
  );
}

export default SqlQueryMaker;
