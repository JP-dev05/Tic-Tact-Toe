export default function Log({ turns, players }) {
  return (
    <ol id="log">
      {turns.map((turn) => (
        <li key={`${turn.square.row}${turn.square.col}`}>
          {turn.player}{" "}
          {turn.player === "X"
            ? players.X.toUpperCase()
            : players.O.toUpperCase()}{" "}
          : Selected Row: {turn.square.row + 1} Column: {turn.square.col + 1}
        </li>
      ))}
    </ol>
  );
}
