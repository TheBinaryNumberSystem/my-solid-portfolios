import Navbar from "./components/Navbar/Navbar.tsx";
import Footar from "./components/Footer/Footar.tsx";
// import Transition from "./components/Transition/Transition.tsx";

function App(props: any) {
  return (
    <>
      {/* <Transition /> */}
      <div style="min-height: 100vh; display: flex; flex-direction: column;">
        <Navbar />
        <main style="flex: 1;">{props.children}</main>
        <Footar />
      </div>
    </>
  );
}

export default App;
