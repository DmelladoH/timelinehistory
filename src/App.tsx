import { Route, Switch } from "wouter";
import Redirect from "./components/redirect";
import Page from "./components/page";

function App() {
  return (
    <>
      <Switch>
        <Route path="/:year">
          <Page />
        </Route>
        <Route>
          <Redirect />
        </Route>
      </Switch>
    </>
  );
}

export default App;
