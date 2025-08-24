import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <h3>LOGIN PAGE</h3>
      <div>
        <form>
          <label for="username">Username:</label>
          <input type="text" id="username" name="username" /><br /><br />
          <label for="password">Password:</label>
          <input type="password" id="password" name="password" /><br /><br />
          <input type="submit" value="Login" />
        </form>
      </div>
    </div>
  );
}

export default App;
