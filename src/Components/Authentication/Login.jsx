// Login.jsx
import { useState, useContext } from 'react';
import styles from '/src/Styles/Login.module.css';
import { useForm } from 'react-hook-form';
import { Form, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { BsEye, BsEyeSlash } from "react-icons/bs";
import Header from '/src/Layouts/Header';
import { LoginUserContext } from "/src/Components/Authentication/LoginUserContext";

// API endpoint
const API_URL = "https://gkvk-qaenv.azurewebsites.net/api/Auth/trainer-login";

const Login = () => {
    const { setInstitute, setRedirectPath } = useContext(LoginUserContext);
    const { register, handleSubmit, formState: { errors } } = useForm({ mode: "onChange" });
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const onSubmit = async (data) => {
        try {
            setLoading(true);

            const response = await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: data.email,  // or phone
                    password: data.password
                }),
            });

            if (!response.ok) {
                throw new Error("Invalid login credentials");
            }

            const result = await response.json();

            // Extract unitName from API response
            const unitName = result.trainerDetails?.unitLocationDetails?.[0]?.unitName || "Unknown Institute";

            // Save institute name in context
            setInstitute(unitName);

            // Store access token for later authenticated API calls
            localStorage.setItem("accessToken", result.accessToken);

            // Redirect path (can be dynamic if API provides it)
            let redirectPath = "/mainLayout";
            if (unitName === "Farm Information Unit") {
                redirectPath = "/fiuMain";
            } else if (unitName === "Agricultural Sciences Museum") {
                redirectPath = "/asmMain";
            }
            setRedirectPath(redirectPath);

            navigate(redirectPath);

        } catch (err) {
            alert(err.message || "Login failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Header style={{ padding: "1em 0" }} />
            <div className={styles.subMain}>
                <div className={styles.whiteBgContainer}>
                    <div className={styles.logContainer}>
                        <Form className="mt-5" onSubmit={handleSubmit(onSubmit)} >
                            {/* Email or Mobile */}
                            <Form.Group className={`mb-3 ${styles.formSubContainer}`}>
                                <Form.Label className={`mt-5 ${styles.formItem} ${styles.formLabel}`}>
                                    Enter Email or Mobile Number
                                </Form.Label>
                                <div style={{display: "flex", flexDirection:"column"}}>
                                <Form.Control
                                    className={styles.formInput}
                                    placeholder="Enter Email or Mobile Number"
                                    {...register("email", { required: true })}
                                />
                                {errors.email && <span style={{ color: 'red' }}>This field is required</span>}
                                </div>
                            </Form.Group>

                            {/* Password */}
                            <Form.Group className={`mb-3 ${styles.formSubContainer}`}>
                                <Form.Label className={`mt-5 ${styles.formItem} ${styles.formLabel}`}>Password</Form.Label>
                                <div style={{ position: "relative", width: "100%" }}>
                                    <Form.Control
                                        type={showPassword ? "text" : "password"}
                                        className={styles.formInput}
                                        placeholder="Enter Password"
                                        {...register("password", { required: true })}
                                    />
                                    <span
                                        onClick={() => setShowPassword(!showPassword)}
                                        style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", cursor: "pointer", color: "rgb(81, 70, 180)" }}
                                    >
                                        {showPassword ? <BsEyeSlash /> : <BsEye />}
                                    </span>
                                </div>
                                {errors.password && <span style={{ color: 'red' }}>Password is required</span>}
                            </Form.Group>

                            {/* Submit */}
                            <div className={styles.buttons}>
                                <Button className={styles.submitButton} type="submit" disabled={loading} style={{ width: "70%", minHeight: "40px" }}>
                                    {loading ? "Logging in..." : "Login"}
                                </Button>
                            </div>
                        </Form>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Login;