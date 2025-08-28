import secheaderbg from '/src/assets/banner.png';
import logo from "/src/assets/logo.jpeg";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome, faCircleUser, faTimes } from '@fortawesome/free-solid-svg-icons';
import styles from '/src/Styles/Header.module.css';
import { useNavigate } from 'react-router-dom';
import { useState, useContext } from "react";
import { UserNameContext } from '../Components/UserNameContext';

const Header = () => {
  const navigate = useNavigate();

const { userDetails, setUserDetails} = useContext(UserNameContext);
  const [showDialog, setShowDialog] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);

//   const [userDetails, setUserDetails] = useState({
//     username: "",
//     phone: "",
//     email: "",
//     image: null,
//   });

  // Handle file upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUserDetails({ ...userDetails, image: URL.createObjectURL(file) });
    }
  };

  // Open dialog for create or edit
  const openDialog = (editMode) => {
    setIsEdit(editMode);
    setShowDialog(true);
    setDropdownOpen(false);
    if (!editMode) {
      // Clear fields for create user
      setUserDetails({ username: "", phone: "", email: "", image: null });
    }
  };

  return (
    <div className={styles.container}>
      <div
        className={styles.header2}
        style={{
          // backgroundImage: `url(${secheaderbg})`,
          // backgroundPosition: "top",

          backgroundColor:"#FFC90E"
        }}
      >
        <div className={styles.header}>
          {/* Logo and Title */}
          <div className={styles.logo}>
            <img src={logo} alt="OkkaligaLogo" />
            <h1 className={styles.whiteheader}>Extension Database Management</h1>
          </div>

          {/* Icons Section */}
          <div className={styles.landingIcons}>
            <h3>
              <FontAwesomeIcon
                icon={faHome}
                style={{ color: "white", height: "40px", width: "40px" }}
                onClick={() => navigate("/")}
              />
            </h3>
            <h3 style={{ position: "relative" }}>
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
                  style={{ color: "white", height: "40px", width: "40px", cursor: "pointer" }}
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                />
              )}

              {/* Dropdown Menu */}
              {dropdownOpen && (
                <div className={styles.dropdownMenu}>
                  <p onClick={() => openDialog(false)}>Create User</p>
                  <p onClick={() => openDialog(true)}>Edit User</p>
                </div>
              )}
            </h3>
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
              onClick={() => setShowDialog(false)}
            />

            <h2 className={styles.dialogTitle}>
              {isEdit ? "Edit User Details" : "Create User"}
            </h2>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Username</label>
              <input
                type="text"
                className={styles.formInput}
                value={userDetails.username}
                onChange={(e) =>
                  setUserDetails({ ...userDetails, username: e.target.value })
                }
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Phone</label>
              <input
                type="tel"
                className={styles.formInput}
                value={userDetails.phone}
                onChange={(e) =>
                  setUserDetails({ ...userDetails, phone: e.target.value })
                }
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Email</label>
              <input
                type="email"
                className={styles.formInput}
                value={userDetails.email}
                onChange={(e) =>
                  setUserDetails({ ...userDetails, email: e.target.value })
                }
              />
            </div>
            
            {!isEdit && (
            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Upload Image</label>
              <input
                type="file"
                accept="image/*"
                className={styles.formInput}
                onChange={handleImageUpload}
              />
            </div>
            )}

            <div className={styles.backContinueBtn}>
              <button
                className={styles.continueButton}
                onClick={() => setShowDialog(false)}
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
