import React, { useState, useEffect } from 'react'
import Header from '../../Layouts/Header'
import styles1 from '/src/Styles/Stepper.module.css'
import styles from "/src/styles/Training.module.css";
import { useLocation, useNavigate } from 'react-router-dom'
import NumberField from '../../Layouts/NumberField';
import TextField from '../../Layouts/TextField';
const NominationAndRewards = ({ formData: initialData = {}, onSubmit }) => {


    const [formData, setFormData] = useState({
        fsoDate: "",
        fsoPlace: "",
        fsoEvent: "",
        title: "",
        maleScStCount: 0,
        maleGenCount: 0,
        femaleScStCount: 0,
        femaleGenCount: 0,
        maleExtensionCount: 0,
        femaleExtensionCount: 0,
        firType: "",
        firNameAndAddress: "",
        firPhoneNumber: "",
        firDetailsOfInnovation: "",
        froNameAndAddress: "",
        froPhoneNumber: "",
        froCropsGrown: ""
    });

    const navigate = useNavigate();
    const location = useLocation();

    const { label } = location.state || { label: "" };

    useEffect(() => {
        if (initialData && Object.keys(initialData).length > 0) {
            setFormData(initialData);
        }
    }, [initialData]);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (onSubmit) {
            onSubmit(formData);
        }
        alert("Form Successfully Submitted!!");
        navigate('/mainLayout', { state: { resetEdit: true } }); // clear editData after save
    };

    const NominationTypeOptions = [
        { value: "Nomination", label: "Nomination"},
        { value: "Awards", label: "Awards"},

    ]


    return (
        <>
            <Header />
            <form onSubmit={handleSubmit}>
                <div className={styles1.stepperLabel}>
                    <div className={styles1.stepperLabel1}>
                        {label && <h2 className={styles1.dropdownLabel}>{label}</h2>}
                    </div>
                </div>
                <div className={styles1.subMain}>
                    <div className={styles1.whiteBgContainer}>
                        <div className={`${styles.borderFields} ${styles.tabContent}`} >

                            <div className={`${styles.formGroup1}`}>
                                <div className={styles.formItem}>
                                    <label>Type:</label>
                                    <Controller
                                        name="nominationType"
                                        control={control}
                                        // rules={{ required: t("PersonalDetails.bloodGroupRequired") }}
                                        render={({ field }) => (
                                            <Select
                                                {...field}
                                                options={NominationTypeOptions}
                                                value={
                                                    NominationTypeOptions.find(
                                                        (opt) => opt.value === formData.nominationType
                                                    ) || null
                                                }
                                                onChange={(opt) =>
                                                    setFormData({ ...formData, nominationType: opt.value })
                                                }
                                                placeholder="-- Select --"
                                                classNamePrefix="controllerSelect"
                                                className={styles.controllerSelect}
                                                isSearchable={true}
                                                styles={{
                                                    control: (base, state) => ({
                                                        ...base,
                                                        borderColor: state.isFocused ? "transparent" : "black",
                                                        boxShadow: "none"

                                                    }),
                                                    option: (base) => ({
                                                        ...base,
                                                        backgroundColor: undefined,
                                                        color: undefined,
                                                    }),

                                                    placeholder: (base) => ({
                                                        ...base,
                                                        color: "gray",
                                                    }),
                                                }}
                                            />
                                        )}
                                    />

                                </div>
                            </div>

                            <div className={` ${styles.formGroup3}`} >
                                <label htmlFor='FSO' > Film Show Organized
                                </label>
                            </div>
                            <div className={`${styles.formGroup1}`} >
                                <div className={styles.formItem}>
                                    <label>Date:</label>
                                    <input
                                        type="date"
                                        value={formData?.fsoDate || ""}
                                        onChange={(e) =>
                                            setFormData({ ...formData, fsoDate: e.target.value })
                                        }

                                    />

                                </div>
                                <TextField
                                    label="Place"
                                    value={formData?.fsoPlace || ""}
                                    placeholder="Enter Place"
                                    onChange={(val) => setFormData({ ...formData, fsoPlace: val })}
                                    className={styles.formItem} />

                                <TextField
                                    label="Related to what event"
                                    value={formData?.fsoEvent || ""}
                                    placeholder="Enter Event"
                                    onChange={(val) => setFormData({ ...formData, fsoEvent: val })}
                                    className={styles.formItem} />

                                <TextField
                                    label="Title of Film"
                                    value={formData?.title || ""}
                                    placeholder="Enter Title of Film"
                                    onChange={(val) => setFormData({ ...formData, title: val })}
                                    className={styles.formItem} />

                                <div className={styles.formItemNumber}>
                                    <label>Male:</label>
                                    <label>SC / ST:</label>

                                    <NumberField
                                        value={formData?.maleScStCount || 0}
                                        onChange={(val) => setFormData({ ...formData, maleScStCount: val })}
                                        min={0}
                                        step={1}
                                    />


                                    <label>Gen:</label>

                                    <NumberField
                                        value={formData?.maleGenCount || 0}
                                        onChange={(val) => setFormData({ ...formData, maleGenCount: val })}
                                        min={0}
                                        step={1}
                                    />

                                </div>
                                <div className={styles.formItemNumber}>
                                    <label>Female:</label>
                                    <label>SC / ST:</label>

                                    <NumberField
                                        value={formData?.femaleScStCount || 0}
                                        onChange={(val) => setFormData({ ...formData, femaleScStCount: val })}
                                        min={0}
                                        step={1}
                                    />


                                    <label>Gen:</label>

                                    <NumberField
                                        value={formData?.femaleGenCount || 0}
                                        onChange={(val) => setFormData({ ...formData, femaleGenCount: val })}
                                        min={0}
                                        step={1}
                                    />

                                </div>

                                <div className={styles.formItemNumber}>
                                    <label>Extension Personnel:</label>
                                    <label>Male:</label>

                                    <NumberField
                                        value={formData?.maleExtensionCount || 0}
                                        onChange={(val) => setFormData({ ...formData, maleExtensionCount: val })}
                                        min={0}
                                        step={1}
                                    />


                                    <label>Female:</label>

                                    <NumberField
                                        value={formData?.femaleExtensionCount || 0}
                                        onChange={(val) => setFormData({ ...formData, femaleExtensionCount: val })}
                                        min={0}
                                        step={1}
                                    />

                                </div>
                            </div>
                        </div>

                        <div className={`${styles.borderFields} ${styles.tabContent}`} >

                            <div className={` ${styles.formGroup3}`} >
                                <label htmlFor='FIR' > Farmer Innovation / ITK Identified / Recognized
                                </label>
                            </div>
                            <div className={`${styles.formGroup1}`} >
                                <TextField
                                    label="Type"
                                    value={formData?.firType || ""}
                                    placeholder="Enter Type"
                                    onChange={(val) => setFormData({ ...formData, firType: val })}
                                    className={styles.formItem} />

                                <TextField
                                    label="Name and Address"
                                    value={formData?.firNameAndAddress || ""}
                                    placeholder="Enter Name and Address"
                                    onChange={(val) => setFormData({ ...formData, firNameAndAddress: val })}
                                    className={styles.formItem} />
                                <div className={styles.formItem}>
                                    <label>Enter Phone Number:</label>
                                    <input
                                        type='tel'
                                        pattern="[0-9]{10}"
                                        placeholder='Enter Phone Number'
                                        value={formData?.firPhoneNumber || ""}
                                        onChange={(e) => setFormData({ ...formData, firPhoneNumber: e.target.value })}
                                    />
                                </div>

                                <TextField
                                    label="Details of Innovation / ITK's"
                                    value={formData?.firDetailsOfInnovation || ""}
                                    placeholder="Enter Details of Innovation / ITK's"
                                    onChange={(val) => setFormData({ ...formData, firDetailsOfInnovation: val })}
                                    className={styles.formItem} />

                            </div>
                        </div>

                        <div className={`${styles.borderFields} ${styles.tabContent}`} >

                            <div className={` ${styles.formGroup3}`} >
                                <label htmlFor='FRO' > Farmer Recognized for Organic Farming
                                </label>
                            </div>
                            <div className={`${styles.formGroup2}`} >
                                <TextField
                                    label="Name and Address"
                                    value={formData?.froNameAndAddress || ""}
                                    placeholder="Enter Name and Address"
                                    onChange={(val) => setFormData({ ...formData, froNameAndAddress: val })}
                                    className={styles.formItem} />

                                <div className={styles.formItem}>
                                    <label>Enter Phone Number:</label>
                                    <input
                                        type='tel'
                                        placeholder='Enter Phone Number'
                                        pattern="[0-9]{10}"
                                        value={formData?.froPhoneNumber || ""}
                                        onChange={(e) => setFormData({ ...formData, froPhoneNumber: e.target.value })}
                                    />
                                </div>
                                <TextField
                                    label="Crops Grown and Produce Sold as Organic"
                                    value={formData?.froCropsGrown || ""}
                                    placeholder="Enter Crops Grown"
                                    onChange={(val) => setFormData({ ...formData, froCropsGrown: val })}
                                    className={styles.formItem3} />

                            </div>

                        </div>

                        <div className={styles1.backContinueBtn}>

                            <button
                                type="submit"
                                className={styles1.backButton}
                            >
                                {initialData?.id ? "Update" : "Submit"}
                            </button>
                        </div>
                    </div>

                </div>

            </form>
        </>

    )
}

export default NominationAndRewards