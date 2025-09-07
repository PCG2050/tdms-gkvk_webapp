import secheaderbg from '/src/assets/banner.png';
import logo from "/src/assets/logo.jpeg";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome, faCircleUser, faTimes, faSignOutAlt } from '@fortawesome/free-solid-svg-icons';
import styles from '/src/Styles/Header.module.css';
import { useLocation, useNavigate } from 'react-router-dom';
import { useState, useContext, useEffect, useRef } from "react";
import { UserNameContext } from '../Components/UserNameContext';

const Header = ({ style = {} }) => {
  const navigate = useNavigate();

  const { userDetails, setUserDetails } = useContext(UserNameContext);
  const [showDialog, setShowDialog] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);

  const location = useLocation();

  const dropdownRef = useRef(null); // 👈 create ref

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setTempUserDetails({ ...tempUserDetails, image: URL.createObjectURL(file) });
    }
  };

  const [tempUserDetails, setTempUserDetails] = useState(userDetails);

  const openDialog = (editMode) => {
    setIsEdit(editMode);
    setShowDialog(true);
    setDropdownOpen(false);

    // Always start with a fresh copy
    if (editMode) {
      setTempUserDetails({ ...userDetails });
    } else {
      setTempUserDetails({ username: "", phone: "", email: "", image: null });
    }
  };


  const hideHomeIcon = location.pathname === "/" || location.pathname === "/land";
  const hideProfileIcon = location.pathname === "/";

  return (
    <div className={styles.container} >
      <div
        className={styles.header2}
        style={{
          backgroundColor: "#FFC90E"
        }}
      >
        <div className={styles.header} style={style}>
          {/* Logo and Title */}
          <div className={styles.logo}>
            <img src={logo} alt="OkkaligaLogo" />
            <h1 className={styles.whiteheader}>Extension Database Management</h1>
          </div>

          {/* Icons Section */}
          <div className={styles.landingIcons}>
            {!hideHomeIcon && (
              <h3>
                <FontAwesomeIcon
                  icon={faHome}
                  style={{ color: "white", height: "40px", width: "40px" }}
                  onClick={() => { const selectedInstitute = localStorage.getItem("selectedInstitute");

                    // Decide home path
                    let homePath = "/mainLayout"; // default
                    if (selectedInstitute === "fti" || selectedInstitute === "ibt_va" || selectedInstitute === "kvk" || selectedInstitute === "stu" || selectedInstitute === "eeu" || selectedInstitute === "naep" || selectedInstitute === "Agricultural Technology Information Center(ATIC)" || selectedInstitute === "Distance Education Unit(DEU)") {
                      homePath = "/mainLayout";
                    } else if (selectedInstitute === "Farm Information Unit(FIU)") {
                      homePath = "/fiuMain";
                    } else if (selectedInstitute === "Agriculatural Science Museum(ASM)") {
                      homePath = "/asmMain";
                    }

                    navigate(homePath);
                  }
                }
                />
              </h3>
            )}

            {!hideProfileIcon && (
              <h3 style={{ position: "relative" }} ref={dropdownRef}>
                {userDetails.image ? (
                  <img
                    src={userDetails.image}
                    alt="user"
                    style={{
                      height: "40px",
                      width: "40px",
                      borderRadius: "50%",
                      cursor: "pointer",
                    }}
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                  />
                ) : (
                  <FontAwesomeIcon
                    icon={faCircleUser}
                    style={{ color: "white", height: "40px", width: "40px", cursor: "pointer", }}
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                  />
                )}

                {/* Dropdown Menu */}
                {dropdownOpen && (
                  <div className={styles.dropdownMenu}>
                    <p onClick={() => openDialog(true)} style={{ color: "rgb(30, 15, 165)" }}>Edit User</p>
                    <p
                      onClick={() => {
                        setDropdownOpen(false);
                        navigate('/');
                        setUserDetails({ username: "", phone: "", email: "", image: null });
                      }}
                      style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", color: "rgb(30, 15, 165)" }}
                    >
                      <FontAwesomeIcon icon={faSignOutAlt} style={{ color: "rgb(30, 15, 165)" }} /> Sign Out
                    </p>
                  </div>
                )}
              </h3>
            )}
          </div>
        </div>
      </div>

      {/* Dialog Box */}
      {showDialog && (
        <div className={styles.dialogOverlay}>
          <div className={styles.dialogBox}>
            {/* Close Icon */}
            <FontAwesomeIcon
              icon={faTimes}
              style={{
                alignSelf: "flex-end",
                cursor: "pointer",
                fontSize: "20px",
                color: "red",
              }}
              onClick={() => { setShowDialog(false) }}
            />

            <h2 className={styles.dialogTitle}>
              {isEdit ? "Edit User" : "Create User"}
            </h2>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Username</label>
              <input
                type="text"
                className={styles.formInput}
                value={tempUserDetails.username}
                onChange={(e) =>
                  setTempUserDetails({ ...tempUserDetails, username: e.target.value })
                }
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Phone</label>
              <input
                type="tel"
                className={styles.formInput}
                value={tempUserDetails.phone}
                onChange={(e) =>
                  setTempUserDetails({ ...tempUserDetails, phone: e.target.value })
                }
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Email</label>
              <input
                type="email"
                className={styles.formInput}
                value={tempUserDetails.email}
                onChange={(e) =>
                  setTempUserDetails({ ...tempUserDetails, email: e.target.value })
                }
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Upload Image</label>
              <input
                type="file"
                accept="image/*"
                className={styles.formInput}
                onChange={handleImageUpload}
              />
            </div>

            <div className={styles.backContinueBtn}>

              <button
                type="button"
                className={styles.continueButton}
                onClick={() => {
                  setUserDetails(tempUserDetails);
                  setShowDialog(false);
                }}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;
