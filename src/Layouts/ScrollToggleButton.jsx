import React, { useEffect, useState } from "react";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";
import styles from "/src/Styles/ArrowUpDown.module.css";

const ScrollToggleButton = ({ containerRef }) => {
  const [isAtBottom, setIsAtBottom] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    const checkScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
      // show button if container is scrollable
      setShowButton(scrollHeight > clientHeight);
      setIsAtBottom(scrollTop + clientHeight >= scrollHeight - 10);
    };

    // Run immediately on mount
    checkScroll();

    // Listen for scroll
    containerRef.current.addEventListener("scroll", checkScroll);
    // Listen for window resize
    window.addEventListener("resize", checkScroll);

    // 👇 Listen for content size changes
    const resizeObserver = new ResizeObserver(checkScroll);
    resizeObserver.observe(containerRef.current);

    return () => {
      if (containerRef.current) {
        containerRef.current.removeEventListener("scroll", checkScroll);
        resizeObserver.disconnect();
      }
      window.removeEventListener("resize", checkScroll);
    };
  }, [containerRef]);

  const handleScrollToggle = () => {
    if (!containerRef.current) return;

    if (isAtBottom) {
      containerRef.current.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  };

  if (!showButton) return null;

  return (
    <div className={styles.scrollButtons}>
      <button onClick={handleScrollToggle} className={styles.scrollToggleBtn}>
        {isAtBottom ? <FaArrowUp /> : <FaArrowDown />}
        <span key={isAtBottom} className={styles.scrollText}>
          {isAtBottom ? "Page Up" : "Page Down"}
        </span>
      </button>
    </div>
  );
};

export default ScrollToggleButton;
