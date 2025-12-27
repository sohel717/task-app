import React, { useState } from "react";

function ApiDocMaker() {
  const [json, setJson] = useState("");
  const [output, setOutput] = useState("");

  const generateDoc = () => {
    if (!json) {
      alert("JSON paste karo");
      return;
    }

    setOutput(
      "Swagger API Docs\n" +
      "------------------\n" +
      "Method: POST\n" +
      "Endpoint: /api/data\n" +
      "Request Body:\n" +
      json
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>API Documentation Maker</h2>

      <textarea
        rows="5"
        placeholder="Paste JSON here"
        value={json}
        onChange={(e) => setJson(e.target.value)}
      />

      <br /><br />

      <button onClick={generateDoc}>
        Generate Docs
      </button>

      <pre>{output}</pre>
    </div>
  );
}

export default ApiDocMaker;
