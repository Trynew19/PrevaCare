import React from "react";
import FeatureShowcase from "./FeatureShowcase";

function App() {
  return (
    <div>
      <main>
        {/* some content above to test scroll entering */}
        {/* <div className="h-screen flex items-center justify-center">
          <h1 className="text-3xl font-bold">Landing top (scroll down to see showcase)</h1>
        </div> */}

        <FeatureShowcase />

        {/* more page content so you can scroll after showcase */}
        {/* <div className="h-screen flex items-center justify-center bg-gray-50">
          <h2 className="text-xl">Page continues after showcase</h2>
        </div> */}
      </main>
    </div>
  );
}

export default App;
