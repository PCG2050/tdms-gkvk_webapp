import { useState, useContext } from 'react';
import { useForm } from 'react-hook-form';
import { Form, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { BsEye, BsEyeSlash } from "react-icons/bs";
import axios from "axios";

import styles from '/src/Styles/Login.module.css';
import Header from '/src/Layouts/Header';
import { LoginUserContext } from "/src/Components/Authentication/LoginUserContext";

const Login = () => {
   const { setUnitName, setRedirectPath } = useContext(LoginUserContext);

    const { register, handleSubmit, formState: { errors } } = useForm({ mode: "onChange" });
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const onSubmit = async (data) => {
        const email  = data.email.trim();
        const password  = data.password;
        setLoading(true);

        try {

            const response = await axios.post(
                "https://gkvk-qaenv.azurewebsites.net/api/Auth/trainer-login",
                JSON.stringify({
                    email: email ,
                    password: password 
                }),
                {
                    headers: {
                        "Content-Type": "application/json",   // 👈 required
                        "Accept": "application/json"
                    }
                }
            );

            // Example response: { token, user: { name, institute, redirectPath } }
            const responseData = response.data;
            const token = responseData.token;
            // Save token if backend provides
            localStorage.setItem("token", token);

            // Update context
            const firstUnitName = responseData.unitLocationDetails?.[0]?.unitName || "";
            setUnitName(firstUnitName);
            localStorage.setItem("unitName", firstUnitName);

            const redirectPath = responseData.redirectPath || "/mainLayout";
            setRedirectPath(redirectPath);

            // Navigate
            navigate(redirectPath);
            // console.log("Login response:", responseData);
        } catch (error) {
            console.error(error);
            alert("Invalid email/mobile or password");
        } finally {
            setLoading(false);
        }

        console.log("Sending:", { email: input, password: enteredPassword });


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
                                <div style={{ position: "relative", width: "100%" }}>
                                    <Form.Control
                                        className={styles.formInput}
                                        placeholder="Enter Email or Mobile Number"
                                        {...register("email", { required: true })}
                                    />
                                </div>
                                {errors.email && <span style={{ color: 'red' }}>This field is required</span>}
                            </Form.Group>

                            {/* Password */}
                            <Form.Group className={`mb-3 ${styles.formSubContainer}`} >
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
                                        style={{
                                            position: "absolute",
                                            right: "10px",
                                            top: "50%",
                                            transform: "translateY(-50%)",
                                            cursor: "pointer",
                                            color: "rgb(81, 70, 180)"
                                        }}
                                    >
                                        {showPassword ? <BsEyeSlash /> : <BsEye />}
                                    </span>
                                </div>
                                {errors.password && <span style={{ color: 'red' }}>Password is required</span>}
                            </Form.Group>

                            {/* Submit */}
                            <div className={styles.buttons}>
                                <Button
                                    className={styles.submitButton}
                                    type="submit"
                                    disabled={loading}
                                >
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
