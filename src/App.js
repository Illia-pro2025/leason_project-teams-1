import Navigation from "./components/Navigation/Navigation";
import { DashboardPage } from "./components/DashboardPage";
import statistics from "./statistics.json";
import advantages from "./advantages.json";

function App() {
  return (
    <>
      <Navigation />
      <DashboardPage statistics={statistics} advantages={advantages} />
    </>
  );
}

export default App;
