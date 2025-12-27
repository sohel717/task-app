import React, { useState } from "react";
import axios from "axios";

function ReelScriptWriter() {
  const [topic, setTopic] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const generateScript = async () => {
    if (!topic) { alert("Enter topic"); return; }

    setLoading(true);
    setResult("");

    try {
      const res = await axios.post("http://127.0.0.1:8000/api/reel-script", { topic });
      setResult(res.data.result);
    } catch (err) {
      console.log(err.response?.data);
      setResult("API failed. Check Laravel backend & OpenAI key.");
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Reel Script Writer </h2>
      <input
        type="text"
        value={topic}
        onChange={e => setTopic(e.target.value)}
        placeholder="Enter topic"
      />
      <br /><br />
      <button onClick={generateScript}>{loading ? "Generating..." : "Generate Script"}</button>
      <pre>{result}</pre>
    </div>
  );
}

export default ReelScriptWriter;
