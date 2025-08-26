// src/App.jsx
function App() {
  const items = ['Home', 'About', 'Contact','Portoflio', 'Services'];

  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default App;