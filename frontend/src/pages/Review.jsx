import { useEffect, useState } from "react";
import api from "../services/api";

function Review() {
  const [words, setWords] = useState([]);
  const [show, setShow] = useState(false);
  const [devMode, setDevMode] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWords();
  }, []);

  const loadWords = async () => {
    try {
      setLoading(true);
      const res = await api.get("/api/review");
      setWords(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleReview = async (result) => {
    try {
      const currentWord = words[0];

      await api.patch(`/api/review/${currentWord._id}`, {
        result,
        devMode,
      });

      setShow(false);

      // Reload fresh review list
      await loadWords();
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (words.length === 0) {
    return <h2>No words due for review 🎉</h2>;
  }

  const word = words[0];

  return (
    <div>
      <h2>Review Mode</h2>

      <p>Words Due: {words.length}</p>

      <div className="dev-mode">
        <label>
          <input
            type="checkbox"
            checked={devMode}
            onChange={() => setDevMode(!devMode)}
          />
          Dev Mode
        </label>
      </div>

      <div className="review-card" key={word._id}>
        <h1>{word.word}</h1>

        {!show ? (
          <button onClick={() => setShow(true)}>
            Reveal
          </button>
        ) : (
          <div className="definition">
            <p>
              <strong>Definition:</strong>
            </p>

            <p>{word.definition}</p>

            <br />

            <p>
              <strong>Example:</strong>
            </p>

            <p>{word.example}</p>

            <br />

            <button
              onClick={() => handleReview("right")}
            >
              Got It Right
            </button>

            <button
              onClick={() => handleReview("wrong")}
            >
              Needs Work
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Review;