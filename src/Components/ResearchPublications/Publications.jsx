import React from 'react'
import styles from '/src/Styles/Training.module.css'
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import OtherTextField from '../../Layouts/OtherTextField'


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
        { value: "Not Applicable", label: "Not Applicable" },
        { value: "Other", label: "Other" },

    ];

    const modeOfPublicationTypes = [
        { value: "NewsPaper", label: "NewsPaper" },
        { value: "Periodical", label: "Periodical" },
        { value: "Journals", label: "Journals" },
        { value: "Papers", label: "Papers" },
        { value: "Not Applicable", label: "Not Applicable" },
        { value: "Other", label: "Other" },
    ];

    const TypesOfOptions = [
        { value: "Date", label: "Date" },
        { value: "Vol No", label: "Vol No" },
        { value: "Page", label: "Page" },
        { value: "Not Applicable", label: "Not Applicable" },
        { value: "Other", label: "Other" },
    ];
    return (
        <>
            <div className={`${styles.borderFields} ${styles.tabContent}`} >
                <div className={`${styles.formGroup1}`} >

                    <div className={styles.formItem}>
                        <label>Type of Publications:</label>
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


                        <OtherTextField
                            watchValue={formData.typeOfPublication}
                            expectedValue="Other"
                            register={register}
                            name="otherPublication"
                            label="Other Type of Publication"
                            value={formData?.otherPublication || ""}
                            onChange={(val) => setFormData({ ...formData, otherPublication: val })} />

                    </div>

                    <div className={styles.formItem}>
                        <label>Title of Publication:</label>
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
                        <label>Mode of Publication:</label>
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


                        <OtherTextField
                            watchValue={formData.modeOfPublication}
                            expectedValue="Other"
                            register={register}
                            name="otherModeOfPublication"
                            label="Other Mode of Publication"
                            value={formData?.otherModeOfPublication || ""}
                            onChange={(val) => setFormData({ ...formData, otherModeOfPublication: val })} />

                    </div>

                    <div className={styles.formItem}>
                        <label>Options:</label>
                        <Controller
                            name="typeOfOptions"
                            control={control}
                            render={({ field }) => (
                                <Select
                                    {...field}
                                    options={TypesOfOptions}
                                    value={
                                        TypesOfOptions.find(
                                            (opt) => opt.value === formData.typeOfOptions
                                        ) || null
                                    }
                                    onChange={(opt) =>
                                        setFormData({ ...formData, typeOfOptions: opt.value })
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


                        <OtherTextField
                            watchValue={formData.typeOfOptions}
                            expectedValue="Other"
                            register={register}
                            name="otherOptions"
                            label="Other Type of Options"
                            value={formData?.otherOptions || ""}
                            onChange={(val) => setFormData({ ...formData, otherOptions: val })} />

                    </div>

                </div>

            </div>




        </>
    )
}

export default Publications