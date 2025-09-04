import React from 'react'
import styles from '/src/Styles/Training.module.css'
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import OtherTextField from '../../Layouts/OtherTextField'
import NumberField from '../../Layouts/NumberField';


const Publications = ({ formData = {}, setFormData }) => {

    const { control, register, watch } = useForm();

    const PublicationTypes = [
        { value: "Popular Articles", label: "Popular Articles" },
        { value: "Research Papers", label: "Research Papers" },
        { value: "Abstracts", label: "Abstracts" },
        { value: "Leaflets", label: "Leaflets" },
        { value: "Folder", label: "Folder" },
        { value: "Training Manual", label: "Training Manual" },
        { value: "Literature/news", label: "Literature/news" },
        { value: "Kvk times", label: "Kvk times" },
        { value: "Book", label: "Book" },
        { value: "Book Chapter", label: "Book Chapter" },
        { value: "Research Articles", label: "Research Articles" },
        { value: "Short note", label: "Short note" },
        { value: "Review Paper", label: "Review Paper" },
        { value: "Short Communication", label: "Short Communication" },
        { value: "Review article", label: "Review article" },
        { value: "Poster", label: "Poster" },
        { value: "Broucher", label: "Broucher" },
        { value: "special article", label: "special article" },
        { value: "bulletin", label: "bulletin" },
        { value: "Handouts", label: "Handouts" },
        { value: "News Letter", label: "News Letter" },
        { value: "Booklet", label: "Booklet" },
        { value: "succes stories", label: "succes stories" },
        { value: "coordinated to TV and radio programme", label: "coordinated to TV and radio programme" },

        { value: "Not Applicable", label: "Not Applicable" },
        { value: "Other", label: "Other" },

    ];

    const modeOfPublicationTypes = [
        { value: "NewsPaper", label: "NewsPaper" },
        { value: "Periodical", label: "Periodical" },
        { value: "Journals", label: "Journals" },
        { value: "Papers", label: "Papers" },
        { value: "Online", label: "Online" },
        { value: "Hardcopy", label: "Hardcopy" },
        { value: "Not Applicable", label: "Not Applicable" },
        { value: "Other", label: "Other" },
    ];

    const regionOptions = [
        { value: "State", label: "State" },
        { value: "National", label: "National" },
        { value: "InterNational", label: "InterNational" },
        { value: "Other", label: "Other" },
    ];

    const handleFileChange = (e, key) => {
        const file = e.target.files[0];
        if (file) {

            if (file.size > 5 * 1024 * 1024) {
                alert("File size should be less than 5MB.");
                e.target.value = ""; // reset input
                return;
            }

            setFormData((prev) => ({
                ...prev,
                [key]: file,
            }));
        }
    };
    return (
        <>
            <div className={`${styles.borderFields} ${styles.tabContent}`} >
                <div className={`${styles.formGroup1}`} >

                    <div className={styles.formItem}>
                        <label>Type :</label>
                        <Controller
                            name="typeOfPublication"
                            control={control}
                            render={({ field }) => (
                                <Select
                                    {...field}
                                    options={PublicationTypes}
                                    value={
                                        PublicationTypes.find(
                                            (opt) => opt.value === formData.typeOfPublication
                                        ) || null
                                    }
                                    onChange={(opt) =>
                                        setFormData({ ...formData, typeOfPublication: opt.value })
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
                    <OtherTextField
                        watchValue={formData.typeOfPublication}
                        expectedValue="Other"
                        register={register}
                        name="otherPublication"
                        label="Other Type of Publication"
                        value={formData?.otherPublication || ""}
                        onChange={(val) => setFormData({ ...formData, otherPublication: val })}
                        className={styles.formItem1} />

                    <div className={styles.formItem}>
                        <label>Title:</label>
                        <input
                            type="text"
                            placeholder="Enter Title of Publication"
                            value={formData?.titleOfPublication || ""}
                            onChange={(e) =>
                                setFormData({ ...formData, titleOfPublication: e.target.value })
                            }

                        />

                    </div>


                    <div className={styles.formItem}>
                        <label>Authors:</label>
                        <input
                            type="text"
                            placeholder="Enter Authors"
                            value={formData?.authors || ""}
                            onChange={(e) =>
                                setFormData({ ...formData, authors: e.target.value })
                            }

                        />

                    </div>

                    <div className={styles.formItem}>
                        <label>Mode:</label>
                        <Controller
                            name="modeOfPublication"
                            control={control}
                            render={({ field }) => (
                                <Select
                                    {...field}
                                    options={modeOfPublicationTypes}
                                    value={
                                        modeOfPublicationTypes.find(
                                            (opt) => opt.value === formData.modeOfPublication
                                        ) || null
                                    }
                                    onChange={(opt) =>
                                        setFormData({ ...formData, modeOfPublication: opt.value })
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
                    <OtherTextField
                        watchValue={formData.modeOfPublication}
                        expectedValue="Other"
                        register={register}
                        name="otherModeOfPublication"
                        label="Other Mode of Publication"
                        value={formData?.otherModeOfPublication || ""}
                        onChange={(val) => setFormData({ ...formData, otherModeOfPublication: val })}
                        className={styles.formItem1} />


                    <div className={styles.formItem}>
                        <label>Region:</label>
                        <Controller
                            name="region"
                            control={control}
                            render={({ field }) => (
                                <Select
                                    {...field}
                                    options={regionOptions}
                                    value={
                                        regionOptions.find(
                                            (opt) => opt.value === formData.region
                                        ) || null
                                    }
                                    onChange={(opt) =>
                                        setFormData({ ...formData, region: opt.value })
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

                    <OtherTextField
                        watchValue={formData.region}
                        expectedValue="Other"
                        register={register}
                        name="otherRegion"
                        label="Other Region"
                        value={formData?.otherRegion || ""}
                        onChange={(val) => setFormData({ ...formData, otherRegion: val })}
                        className={styles.formItem1} />

                </div>

                <div className={`${styles.borderFields} ${styles.tabContent}`} >
                    <div className={` ${styles.formGroup3}`} >
                        <label htmlFor='sourceOfInfo' > Source of Information
                        </label>
                    </div>

                    <div className={`${styles.formGroup2}`} >
                        <div className={styles.formItem2}>
                            <label>Date:</label>
                            <input
                                type="date"
                                value={formData?.proposalDate || ""}
                                onChange={(e) =>
                                    setFormData({ ...formData, proposalDate: e.target.value })
                                }

                            />

                        </div>
                        <div className={styles.formItem2}>
                            <label>Source :</label>
                            <Controller
                                name="typeOfPublication"
                                control={control}
                                render={({ field }) => (
                                    <Select
                                        {...field}
                                        options={PublicationTypes}
                                        value={
                                            PublicationTypes.find(
                                                (opt) => opt.value === formData.typeOfPublication
                                            ) || null
                                        }
                                        onChange={(opt) =>
                                            setFormData({ ...formData, typeOfPublication: opt.value })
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

                        <div className={styles.formItem2}>
                            <label>Title of thesis / Project/ Paper/ Others:</label>
                            <input
                                type="text"
                                placeholder="Enter Title of thesis / Project/ Paper/ Others:"
                                value={formData?.titleOfThesis || ""}
                                onChange={(e) =>
                                    setFormData({ ...formData, titleOfThesis: e.target.value })
                                }

                            />

                        </div>
                        <OtherTextField
                            watchValue={formData.typeOfPublication}
                            expectedValue="Other"
                            register={register}
                            name="otherPublication"
                            label="Other Type of Publication"
                            value={formData?.otherPublication || ""}
                            onChange={(val) => setFormData({ ...formData, otherPublication: val })}
                            className={styles.formItem1} />
                    </div>
                </div>

                <div className={`${styles.borderFields} ${styles.tabContent}`} >
                    <div className={` ${styles.formGroup3}`} >
                        <label htmlFor='fundingAgency' > Funding Agency
                        </label>
                    </div>

                    <div className={`${styles.formGroup1}`} >
                        <div className={styles.formItemNumber}>

                            <label>Funds(Rs):</label>

                            <NumberField
                                value={formData?.FundAgencyAmount || 0}
                                onChange={(val) => setFormData({ ...formData, FundAgencyAmount: val })}
                                min={0}
                                step={1}
                            />

                        </div>

                        <div className={styles.formItem}>
                            <label>Sponsor Details:</label>
                            <input
                                type="text"
                                value={formData?.sponsorDetails || ""}
                                onChange={(e) =>
                                    setFormData({ ...formData, sponsorDetails: e.target.value })
                                }
                                placeholder="Enter Sponsor Details"
                            />

                        </div>

                    </div>

                </div>

                <div className={`${styles.borderFields} ${styles.tabContent}`} >
                    <div className={` ${styles.formGroup3}`} >
                        <label htmlFor='permissionLetter' > University Permission Letter
                        </label>
                    </div>

                    <div className={`${styles.formGroup1}`} >
                        <div className={styles.formItem}>
                            <label>Date:</label>
                            <input
                                type="date"
                                value={formData?.permissionDate || ""}
                                onChange={(e) =>
                                    setFormData({ ...formData, permissionDate: e.target.value })
                                }

                            />

                        </div>

                        <div className={styles.formItem}>
                            <label>Upload Photo:</label>
                            <input
                                type="file"
                                accept="image/jpeg, image/jpg, image/png"
                                onChange={(e) => handleFileChange(e, "permissionLetter")}
                            />
                            {formData.permissionLetter && (
                                <p>
                                    Selected file: <strong>{formData.permissionLetter.name}</strong>
                                </p>
                            )}
                        </div>
                    </div>

                </div>




            </div>




        </>
    )
}

export default Publications