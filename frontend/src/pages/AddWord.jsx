import { useState } from "react";
import api from "../services/api";

function AddWord() {
  const [word, setWord] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAddWord = async () => {
    if (!word.trim()) {
      setMessage("Please enter a word");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const res = await api.post("/api/words", {
        word,
      });

      setMessage(` Saved: ${res.data.word}`);
      setWord("");
    } catch (error) {
      console.log(error);

      setMessage(
        error.response?.data?.message ||
        "Failed to add word"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Add Word</h2>

      <input
        value={word}
        onChange={(e) => setWord(e.target.value)}
        placeholder="Enter a word"
      />

      <button
        onClick={handleAddWord}
        disabled={loading}
      >
        {loading ? "Adding..." : "Add"}
      </button>

      <p>{message}</p>
    </div>
  );
}

export default AddWord;