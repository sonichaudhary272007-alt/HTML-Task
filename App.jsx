
import HelloWorld from './HelloWorld';

function App() {
  const name = "Student";
  const age = 20;

  return (
    <div>
      <HelloWorld />

      <h2>Dynamic Expressions in JSX</h2>

      <p>My name is {name}</p>
      <p>My age is {age}</p>
      <p>Sum = {10 + 20}</p>
      <p>Current Year: {new Date().getFullYear()}</p>
    </div>
  );
}

export default App;
