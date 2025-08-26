import secheaderbg from '/src/assets/banner.png'
import logo from "/src/assets/logo.jpeg";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome } from '@fortawesome/free-solid-svg-icons';
import { faCircleUser } from '@fortawesome/free-solid-svg-icons';
import styles from '/src/Styles/Header.module.css'
import { useNavigate } from 'react-router-dom';

const Header = () => {
    const navigate = useNavigate();
  return (
     <div className={styles.container}>
        <div
            className={styles.header2}
            style={{
                backgroundImage: `url(${secheaderbg})`,
                backgroundPosition: "center",
            }}
            >
            <div className={styles.header}>
                <div className={styles.logo}>
                    <img src={logo} alt="OkkaligaLogo" />
                    <h1 className={styles.whiteheader}>Extension Database Management</h1>
                </div>

                <div className={styles.landingIcons}>
                    <h3>
                        <FontAwesomeIcon
                        icon={faHome}
                        style={{ color: "white", height: "40px", width: "40px" }}
                        onClick={() => navigate("/")}
                        />
                    </h3>
                    <h3>
                        <FontAwesomeIcon
                        icon={faCircleUser}
                        style={{ color: "white", height: "40px", width: "40px" }}
                        />
                    </h3>
                </div>
            </div> 

        </div>
    </div>
  )
}

export default Header