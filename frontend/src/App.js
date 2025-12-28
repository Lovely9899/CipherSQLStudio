import { useEffect, useState } from "react";

function App() {
  const [assignments, setAssignments] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetch("https://improved-carnival-wrr7qvggw75gfvjpp-3000.app.github.dev/)
      .then(res => res.json())
      .then(data => setAssignments(data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Assignments</h1>

      <ul>
        {assignments.map(a => (
          <li key={a.id}>
            <b>{a.title}</b> - {a.difficulty}
          </li>
        ))}
      </ul>

      <h2>SQL Editor</h2>
      <textarea
        rows="5"
        cols="60"
        placeholder="Write your SQL query here..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <br /><br />
      <button>Run Query</button>
    </div>
  );
}

export default App;
