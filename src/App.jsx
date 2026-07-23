import Header from "./components/Header";
import Greeting from "./components/Greeting";
import { PrimaryButton, IconButton } from "./components/Buttons";
import JsxDemo from "./components/JsxDemo";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <Header />
      <Greeting />
      <PrimaryButton
        Submit="Submit"
        onClick={() => console.log("Submit clicked")}
      />
      <IconButton
        Submit="Search"
        onClick={() => console.log("Search clicked")}
      />
      <Footer />
      <JsxDemo />
    </div>
  );
}

export default App;