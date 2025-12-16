import "./App.css";
import NavBar from "./component/NavBar";
import AppRoute from "./routes/AppRoute";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <NavBar />
      <div className="flex-1 mt-16 bg-white">
        <AppRoute />
      </div>
    </div>
  );
}

export default App;
