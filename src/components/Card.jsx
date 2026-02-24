function Card({ children, isDead }) {
  return (
    <div className={`card ${isDead ? "dead" : "alive"}`}>
      {children}
    </div>
  );
}

export default Card;