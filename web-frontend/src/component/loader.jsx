const Loader = () => {
  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        position: "fixed", 
        top: 0,
        left: 0,
        height: "100vh",
        width: "100vw",
        zIndex: 1050,
        backgroundColor: "transparent ", 
      }}
    >
      <div
        className="spinner-border loader"
        role="status"
        style={{ width: "4rem", height: "4rem" }}
      >
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );
};

export default Loader;
