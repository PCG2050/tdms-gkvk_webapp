import { useState } from 'react'
import styles from '/src/Styles/Login.module.css'
import { useForm } from 'react-hook-form';
import { Form, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { BsEye, BsEyeSlash } from "react-icons/bs";
import Header from '/src/Layouts/Header';
import { useContext } from "react";
import { LoginUserContext } from "/src/Components/Authentication/LoginUserContext";

const Login = () => {
    const { setInstitute, setRedirectPath } = useContext(LoginUserContext);

    const { register, handleSubmit, formState: { errors } } = useForm({ mode: "onChange" });
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);


    const users = [
        { email: "abc@fti.com", mobileNumber: "9876543210", password: "654321", institute: "Farmers Training Institute(FTI)", redirectPath: "/mainLayout" },
        { email: "abc@ibtva.com", mobileNumber: "9123456780", password: "654321", institute: "Institute of Baking Technology and Value Addition(IBT & VA)", redirectPath: "/mainLayout" },
        { email: "abc@kvk.com", mobileNumber: "9000000001", password: "654321", institute: "Krishi Vigyan Kendra (KVK)", redirectPath: "/mainLayout" },
        { email: "abc@stu.com", mobileNumber: "9000000002", password: "654321", institute: "Staff Training Unit(STU)", redirectPath: "/mainLayout" },
        { email: "abc@eeu.com", mobileNumber: "9000000003", password: "654321", institute: "Extension Education Unit (EEU)", redirectPath: "/mainLayout" },
        { email: "abc@naep.com", mobileNumber: "9000000004", password: "654321", institute: "National Agricultural Extension Project (NAEP)", redirectPath: "/mainLayout" },
        { email: "abc@atic.com", mobileNumber: "9000000005", password: "654321", institute: "Agricultural Technology Information Centre (ATIC)", redirectPath: "/mainLayout" },
        { email: "abc@fiu.com", mobileNumber: "9000000006", password: "654321", institute: "Farm Information Unit(FIU)", redirectPath: "/fiuMain" },
        { email: "abc@asm.com", mobileNumber: "9000000007", password: "654321", institute: "Agricultural Science Museum(ASM)", redirectPath: "/asmMain" },
        { email: "abc@deu.com", mobileNumber: "9000000008", password: "654321", institute: "Distance Education Unit(DEU)", redirectPath: "/mainLayout" },
    ];


    const onSubmit = (data) => {
        const input = data.email.trim();
        const enteredPassword = data.password;

        // ✅ Find the actual user instead of just true/false
        const foundUser = users.find(
            (u) =>
                (u.email === input || u.mobileNumber === input) &&
                u.password === enteredPassword
        );

        if (foundUser) {
            setInstitute(foundUser.institute);  // ✅ update context + localStorage
            setRedirectPath(foundUser.redirectPath); // e.g., "/fiuMain", "/asmMain", "/mainLayout"
            navigate(foundUser.redirectPath);           // ✅ go to main layout
        } else {
            alert("Invalid email/mobile or password");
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