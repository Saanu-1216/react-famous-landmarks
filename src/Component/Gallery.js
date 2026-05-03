import React from "react";
import Profile from "./Profile";

import tajmahal from "../Img/tajmahal.jpg";
import eiffel from "../Img/eiffel.jpg";
import greatwall from "../Img/greatwall.jpg";

function Gallery() {
  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        flexWrap: "wrap",
        justifyContent: "center", // center horizontally
        alignItems: "center",
      }}
    >
      <Profile
        name="Taj Mahal"
        location="Agra, India"
        image={tajmahal}
        description="A white marble monument built by Shah Jahan."
      />

      <Profile
        name="Eiffel Tower"
        location="Paris, France"
        image={eiffel}
        description="A famous iron tower and symbol of France."
      />

      <Profile
        name="Great Wall of China"
        location="China"
        image={greatwall}
        description="A long ancient wall built for protection in china."
      />
    </div>
  );
}

export default Gallery;