// src/App.jsx
function Button(props) {
  return <button style={{ backgroundColor: props.color }}>{props.text}</button>;
}

function App() {
  return (
    <div>
      <Button text="Click Me" color="blue" />
      <Button text="Learn More" color="black" />
    </div>
  );
}

export default App;