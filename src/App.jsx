import React, { useState } from "react";
import { login, processFolder, chat, getSession } from "./api";

function App() {
  const [session, setSession] = useState(getSession());
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const handleLogin = async () => {
    const res = await login();
    window.location.href = res.auth_url;
  };

  const handleProcess = async () => {
    const folderId = "10gsymm5agKvyJlIk_ocFOw6513xi1J5r";

    const res = await processFolder(session, folderId);
    alert(res.message);
  };

  const handleChat = async () => {
    const res = await chat(session, question);
    setAnswer(res.answer || JSON.stringify(res));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>📄 Document QA Agent</h1>

      {!session ? (
        <button onClick={handleLogin}>
          Login with Google
        </button>
      ) : (
        <>
          <p>✅ Logged in</p>

          <button onClick={handleProcess}>
            Process Drive Folder
          </button>

          <div style={{ marginTop: "20px" }}>
            <input
              type="text"
              placeholder="Ask question..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              style={{ padding: "10px", width: "300px" }}
            />

            <br /><br />

            <button onClick={handleChat}>
              Ask
            </button>
          </div>

          {answer && (
            <div style={{ marginTop: "20px" }}>
              <h3>Answer:</h3>
              <p>{answer}</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default App;
