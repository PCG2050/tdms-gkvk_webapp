import { FaArrowUp, FaArrowDown } from "react-icons/fa";
import { useState, useRef } from "react";
import styles from "/src/Styles/Stepper.module.css";


const PageScroll = () => {

  const [showScrollButtons, setShowScrollButtons] = useState(false);
  const whiteBoxRef = useRef(null);

  const scrollToTop = () => {
    if (whiteBoxRef.current) {
      whiteBoxRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const scrollToBottom = () => {
    if (whiteBoxRef.current) {
      whiteBoxRef.current.scrollTo({
        top: whiteBoxRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  };



  return (
    <>
      {showScrollButtons && (
        <div className={styles.scrollButtons}>
          <button onClick={scrollToTop}>
            <FaArrowUp />
          </button>
          <button onClick={scrollToBottom}>
            <FaArrowDown />
          </button>
        </div>
      )}
    </>
  );
};

export default PageScroll;
