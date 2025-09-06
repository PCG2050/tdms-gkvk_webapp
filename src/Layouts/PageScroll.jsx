import { FaArrowUp, FaArrowDown } from "react-icons/fa";

const PageScroll = () => {
  return (
    <div
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        zIndex: 2000,
      }}
    >
      {/* Up Arrow */}
      <button
        style={{
          border: "none",
          background: "#5146b4",
          color: "white",
          borderRadius: "50%",
          width: "45px",
          height: "45px",
          cursor: "pointer",
          fontSize: "18px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
        }}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <FaArrowUp />
      </button>

      {/* Down Arrow */}
      <button
        style={{
          border: "none",
          background: "#5146b4",
          color: "white",
          borderRadius: "50%",
          width: "45px",
          height: "45px",
          cursor: "pointer",
          fontSize: "18px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
        }}
        onClick={() =>
          window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" })
        }
      >
        <FaArrowDown />
      </button>
    </div>
  );
};

export default PageScroll;
