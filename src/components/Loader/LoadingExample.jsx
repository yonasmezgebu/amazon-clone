import React from "react";
import { FadeLoader } from "react-spinners";//be carefull in heare


function LoadingExample() {
  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
      <FadeLoader
        height={15}
        width={5}
        radius={2}
        margin={2}
        color="blue"
        ariaLabel="loading"
      />
    </div>
  );
}

export default LoadingExample;
