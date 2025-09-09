import { useState } from 'react'
import styles from '/src/Styles/Login.module.css'
import { useForm } from 'react-hook-form';
import { Form, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { BsEye, BsEyeSlash } from "react-icons/bs";
import Header from '/src/Layouts/Header';

const Login = () => {
    const { register, handleSubmit, formState: { errors } } = useForm({ mode: "onChange" });
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);

    const onSubmit = (data) => {
        const hardCodedUser = {
            email: "abc@gmail.com",
            mobileNumber: "9876543210",
            password: "654321"
        };

        const input = data.email.trim();
        const enteredPassword = data.password;

        const isUserMatch =
            hardCodedUser.email === input || hardCodedUser.mobileNumber === input;

        if (!isUserMatch) {
            alert("User not found. Please enter valid email or phone");
            return;
        }

        if (hardCodedUser.password === enteredPassword) {

            navigate("/land");
        } else {
            alert("Incorrect Password");
        }
    };

    return (
        <>
            <Header style={{ padding: "1em 0" }} />
            <div className={styles.subMain}>
                <div className={styles.whiteBgContainer}>
                    <div className={styles.logContainer}>
                        <Form className="mt-5" onSubmit={handleSubmit(onSubmit)} >

                            {/* Email / Mobile */}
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
                                <Button className={styles.submitButton} type="submit">
                                    Login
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
