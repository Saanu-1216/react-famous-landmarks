import React from "react";

function Profile(props) {
  return (
    <div style={styles.card}>
      <img src={props.image} alt={props.name} style={styles.image} />
      <h2 style={styles.name}>{props.name}</h2>
      <p style={styles.location}>📍 {props.location}</p>
      <p style={styles.description}>{props.description}</p>
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "15px",
    width: "250px",
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    transition: "transform 0.2s",
  },
  image: {
    width: "100%",
    height: "150px",
    borderRadius: "10px",
    objectFit: "cover",
    marginBottom: "10px",
  },
  name: {
    fontSize: "18px",
  },
  location: {
    fontSize: "14px",
    color: "#777",
  },
  description: {
    fontSize: "14px",
    color: "#555",
  },
};

export default Profile;