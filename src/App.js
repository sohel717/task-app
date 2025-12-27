import ReelScriptWriter from "./ReelScriptWriter";
import ApiDocMaker from "./ApiDocMaker";
import SqlQueryMaker from "./SqlQueryMaker";

function App() {
  return (
    <div>
      <ReelScriptWriter />
      <hr />
      <ApiDocMaker />
      <hr />
      <SqlQueryMaker />
    </div>
  );
}

export default App;
