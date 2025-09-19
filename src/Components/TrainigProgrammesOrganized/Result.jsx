import React, { useState } from 'react'
import styles from "/src/styles/Training.module.css";
import { useForm, Controller } from "react-hook-form";
import Select from "react-select";
import UploadPhoto from "../../Layouts/UploadPhoto";
import UploadVideo from '../../Layouts/UploadVideo';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useLocation } from 'react-router-dom';
import { label } from 'framer-motion/client';
import TextField from '../../Layouts/TextField';
import NumberField from '../../Layouts/NumberField';
import DecimalNumber from '../../Layouts/DecimalNumber';

const Result = ({ formData = {}, setFormData }) => {
    const { control } = useForm();
    const [year, setYear] = useState();

    const location = useLocation();
    console.log("Location state:", location.state);
    const selectedInstitute = localStorage.getItem("selectedInstitute");

    const TechOptions = [
        { value: "TO1", label: "TO1" },
        { value: "TO2", label: "TO2" },
        { value: "TO3", label: "TO3" },
        { value: "TO4", label: "TO4" },
        { value: "TO5", label: "TO5" },
    ];

    const DemoOptions = [
        { value: "Check", label: "Check" },
        { value: "Demo", label: "Demo" },
    ];
    return (
        <>


            <div className={`${styles.borderFields} ${styles.tabContent}`} >
                {formData.category === "On Farm Testing(OFT)" && (
                    <>
                        <div className={` ${styles.formGroup3}`} >
                            <label htmlFor='progressReport' className={styles.subHead}> OFT Results:
                            </label>
                        </div>
                        <div className={`${styles.formGroup1}`}>
                            <div className={styles.formItem}>
                                {" "}
                                <label>Details of Tech:</label>{" "}
                                <Controller
                                    name="detailsOfTech"
                                    control={control}
                                    render={({ field }) => (
                                        <Select
                                            {...field}
                                            options={TechOptions}
                                            value={
                                                TechOptions.find((opt) => opt.value === formData.detailsOfTech) ||
                                                null
                                            }
                                            onChange={(opt) =>
                                                setFormData({ ...formData, detailsOfTech: opt.value })
                                            }
                                            placeholder="-- Select --"
                                            classNamePrefix="controllerSelect2"
                                            className={styles.controllerSelect2}
                                            isSearchable={true}
                                            styles={{
                                                control: (base, state) => ({
                                                    ...base,
                                                    borderColor: state.isFocused ? "transparent" : "black",
                                                    boxShadow: "none",
                                                }),
                                                option: (base) => ({
                                                    ...base,
                                                    backgroundColor: undefined,
                                                    color: undefined,
                                                }),
                                                placeholder: (base) => ({ ...base, color: "gray" }),
                                            }}
                                        />
                                    )}
                                />{" "}
                            </div>
                        </div>
                        <div className={styles.formGroup1}>


                            <TextField
                                name="parameter1"
                                label="Parameter1"
                                value={formData?.parameter1 || ""}
                                onChange={(val) =>
                                    setFormData({ ...formData, parameter1: val })
                                }
                                className={styles.formItem} />

                            <TextField
                                name="observation1"
                                label="Observation"
                                value={formData?.observation1 || ""}
                                onChange={(val) =>
                                    setFormData({ ...formData, observation1: val })
                                }
                                className={styles.formItem} />

                            <TextField
                                name="parameter2"
                                label="Parameter2"
                                value={formData?.parameter2 || ""}
                                onChange={(val) =>
                                    setFormData({ ...formData, parameter2: val })
                                }
                                className={styles.formItem} />


                            <TextField
                                name="observation2"
                                label="Observation"
                                value={formData?.observation2 || ""}
                                onChange={(val) =>
                                    setFormData({ ...formData, observation2: val })
                                }
                                className={styles.formItem} />

                            <TextField
                                name="parameter3"
                                label="Parameter3"
                                value={formData?.parameter3 || ""}
                                onChange={(val) =>
                                    setFormData({ ...formData, parameter3: val })
                                }
                                className={styles.formItem} />

                            <TextField
                                name="observation3"
                                label="Observation"
                                value={formData?.observation3 || ""}
                                onChange={(val) =>
                                    setFormData({ ...formData, observation3: val })
                                }
                                className={styles.formItem} />

                            <TextField
                                name="parameter4"
                                label="Parameter4"
                                value={formData?.parameter4 || ""}
                                onChange={(val) =>
                                    setFormData({ ...formData, parameter4: val })
                                }
                                className={styles.formItem} />

                            <TextField
                                name="observation4"
                                label="Observation"
                                value={formData?.observation4 || ""}
                                onChange={(val) =>
                                    setFormData({ ...formData, observation4: val })
                                }
                                className={styles.formItem} />

                            <TextField
                                name="parameter5"
                                label="Parameter5"
                                value={formData?.parameter5 || ""}
                                onChange={(val) =>
                                    setFormData({ ...formData, parameter5: val })
                                }
                                className={styles.formItem} />

                            <TextField
                                name="observation5"
                                label="Observation"
                                value={formData?.observation5 || ""}
                                onChange={(val) =>
                                    setFormData({ ...formData, observation5: val })
                                }
                                className={styles.formItem} />

                            <div className={styles.formItemNumber}>
                                <label>Yield(t/ha):</label>
                                <DecimalNumber
                                    value={formData?.oftYield || 0}
                                    onChange={(val) => setFormData({ ...formData, oftYield: val })}
                                    min={0}
                                    step={0.1}
                                />
                            </div>

                            <div className={styles.formItemNumber}>
                                <label>Gross Cost:</label>

                                <NumberField
                                    value={formData?.grossCost || 0}
                                    onChange={(val) =>
                                        setFormData({ ...formData, grossCost: val })
                                    }
                                    min={0}
                                    step={1}
                                />
                            </div>

                            <div className={styles.formItemNumber}>
                                <label>Gross Returns:</label>

                                <NumberField
                                    value={formData?.grossReturns || 0}
                                    onChange={(val) =>
                                        setFormData({ ...formData, grossReturns: val })
                                    }
                                    min={0}
                                    step={1}
                                />
                            </div>

                            <div className={styles.formItemNumber}>
                                <label>Net Returns:</label>

                                <NumberField
                                    value={formData?.netReturns || 0}
                                    onChange={(val) =>
                                        setFormData({ ...formData, netReturns: val })
                                    }
                                    min={0}
                                    step={1}
                                />
                            </div>



                        </div>
                    </>
                )}

                {(formData.category === "FLD") && (
                    <>
                        <div className={` ${styles.formGroup3}`} >
                            <label htmlFor='progressReport' className={styles.subHead}> FLD Results:
                            </label>
                        </div>
                        <div className={`${styles.formGroup1}`}>
                            <div className={styles.formItem}>
                                {" "}
                                <label>Details of Demonstration:</label>{" "}
                                <Controller
                                    name="detailsOfDemonstration"
                                    control={control}
                                    render={({ field }) => (
                                        <Select
                                            {...field}
                                            options={DemoOptions}
                                            value={
                                                DemoOptions.find((opt) => opt.value === formData.detailsOfDemonstration) ||
                                                null
                                            }
                                            onChange={(opt) =>
                                                setFormData({ ...formData, detailsOfDemonstration: opt.value })
                                            }
                                            placeholder="-- Select --"
                                            classNamePrefix="controllerSelect2"
                                            className={styles.controllerSelect2}
                                            isSearchable={true}
                                            styles={{
                                                control: (base, state) => ({
                                                    ...base,
                                                    borderColor: state.isFocused ? "transparent" : "black",
                                                    boxShadow: "none",
                                                }),
                                                option: (base) => ({
                                                    ...base,
                                                    backgroundColor: undefined,
                                                    color: undefined,
                                                }),
                                                placeholder: (base) => ({ ...base, color: "gray" }),
                                            }}
                                        />
                                    )}
                                />{" "}
                            </div>
                        </div>
                        <div className={styles.formGroup1}>


                            <TextField
                                name="fldParameter1"
                                label="Parameter1"
                                value={formData?.fldParameter1 || ""}
                                onChange={(val) =>
                                    setFormData({ ...formData, fldParameter1: val })
                                }
                                className={styles.formItem} />

                            <TextField
                                name="fldObservation1"
                                label="Observation"
                                value={formData?.fldObservation1 || ""}
                                onChange={(val) =>
                                    setFormData({ ...formData, fldObservation1: val })
                                }
                                className={styles.formItem} />

                            <TextField
                                name="fldParameter2"
                                label="Parameter2"
                                value={formData?.fldParameter2 || ""}
                                onChange={(val) =>
                                    setFormData({ ...formData, fldParameter2: val })
                                }
                                className={styles.formItem} />


                            <TextField
                                name="fldObservation2"
                                label="Observation"
                                value={formData?.fldObservation2 || ""}
                                onChange={(val) =>
                                    setFormData({ ...formData, fldObservation2: val })
                                }
                                className={styles.formItem} />

                            <TextField
                                name="fldParameter3"
                                label="Parameter3"
                                value={formData?.fldParameter3 || ""}
                                onChange={(val) =>
                                    setFormData({ ...formData, fldParameter3: val })
                                }
                                className={styles.formItem} />

                            <TextField
                                name="fldObservation3"
                                label="Observation"
                                value={formData?.fldObservation3 || ""}
                                onChange={(val) =>
                                    setFormData({ ...formData, fldObservation3: val })
                                }
                                className={styles.formItem} />

                            <TextField
                                name="fldParameter4"
                                label="Parameter4"
                                value={formData?.fldParameter4 || ""}
                                onChange={(val) =>
                                    setFormData({ ...formData, fldParameter4: val })
                                }
                                className={styles.formItem} />

                            <TextField
                                name="fldObservation4"
                                label="Observation"
                                value={formData?.fldObservation4 || ""}
                                onChange={(val) =>
                                    setFormData({ ...formData, fldObservation4: val })
                                }
                                className={styles.formItem} />

                            <TextField
                                name="fldParameter5"
                                label="Parameter5"
                                value={formData?.fldParameter5 || ""}
                                onChange={(val) =>
                                    setFormData({ ...formData, fldParameter5: val })
                                }
                                className={styles.formItem} />

                            <TextField
                                name="fldObservation5"
                                label="Observation"
                                value={formData?.fldObservation5 || ""}
                                onChange={(val) =>
                                    setFormData({ ...formData, fldObservation5: val })
                                }
                                className={styles.formItem} />

                            <div className={styles.formItemNumber}>
                                <label>Yield(t/ha):</label>
                                <DecimalNumber
                                    value={formData?.fldYield || 0}
                                    onChange={(val) => setFormData({ ...formData, fldYield: val })}
                                    min={0}
                                    step={0.1}
                                />
                            </div>

                            <div className={styles.formItemNumber}>
                                <label>Gross Cost:</label>

                                <NumberField
                                    value={formData?.fldGrossCost || 0}
                                    onChange={(val) =>
                                        setFormData({ ...formData, fldGrossCost: val })
                                    }
                                    min={0}
                                    step={1}
                                />
                            </div>

                            <div className={styles.formItemNumber}>
                                <label>Gross Returns:</label>

                                <NumberField
                                    value={formData?.fldGrossReturns || 0}
                                    onChange={(val) =>
                                        setFormData({ ...formData, fldGrossReturns: val })
                                    }
                                    min={0}
                                    step={1}
                                />
                            </div>

                            <div className={styles.formItemNumber}>
                                <label>Net Returns:</label>

                                <NumberField
                                    value={formData?.fldNetReturns || 0}
                                    onChange={(val) =>
                                        setFormData({ ...formData, fldNetReturns: val })
                                    }
                                    min={0}
                                    step={1}
                                />
                            </div>



                        </div>
                    </>
                )}
            </div>


            {/* {(formData.category === "FLD") && (
                <>
                    <div className={`${styles.borderFields} ${styles.tabContent}`} >
                        {formData.category === "On Farm Testing(OFT)" && (
                            <>
                                <div className={` ${styles.formGroup3}`} >
                                    <label htmlFor='progressReport' className={styles.subHead}> OFT Results:
                                    </label>
                                </div>
                                <div className={`${styles.formGroup1}`}>
                                    <div className={styles.formItem}>
                                        {" "}
                                        <label>Details of Tech:</label>{" "}
                                        <Controller
                                            name="detailsOfTech"
                                            control={control}
                                            render={({ field }) => (
                                                <Select
                                                    {...field}
                                                    options={TechOptions}
                                                    value={
                                                        TechOptions.find((opt) => opt.value === formData.detailsOfTech) ||
                                                        null
                                                    }
                                                    onChange={(opt) =>
                                                        setFormData({ ...formData, detailsOfTech: opt.value })
                                                    }
                                                    placeholder="-- Select --"
                                                    classNamePrefix="controllerSelect2"
                                                    className={styles.controllerSelect2}
                                                    isSearchable={true}
                                                    styles={{
                                                        control: (base, state) => ({
                                                            ...base,
                                                            borderColor: state.isFocused ? "transparent" : "black",
                                                            boxShadow: "none",
                                                        }),
                                                        option: (base) => ({
                                                            ...base,
                                                            backgroundColor: undefined,
                                                            color: undefined,
                                                        }),
                                                        placeholder: (base) => ({ ...base, color: "gray" }),
                                                    }}
                                                />
                                            )}
                                        />{" "}
                                    </div>
                                </div>
                                <div className={styles.formGroup1}>


                                    <TextField
                                        name="parameter1"
                                        label="Parameter1"
                                        value={formData?.parameter1 || ""}
                                        onChange={(val) =>
                                            setFormData({ ...formData, parameter1: val })
                                        }
                                        className={styles.formItem} />

                                    <TextField
                                        name="observation1"
                                        label="Observation"
                                        value={formData?.observation1 || ""}
                                        onChange={(val) =>
                                            setFormData({ ...formData, observation1: val })
                                        }
                                        className={styles.formItem} />

                                    <TextField
                                        name="parameter2"
                                        label="Parameter2"
                                        value={formData?.parameter2 || ""}
                                        onChange={(val) =>
                                            setFormData({ ...formData, parameter2: val })
                                        }
                                        className={styles.formItem} />


                                    <TextField
                                        name="observation2"
                                        label="Observation"
                                        value={formData?.observation2 || ""}
                                        onChange={(val) =>
                                            setFormData({ ...formData, observation2: val })
                                        }
                                        className={styles.formItem} />

                                    <TextField
                                        name="parameter3"
                                        label="Parameter3"
                                        value={formData?.parameter3 || ""}
                                        onChange={(val) =>
                                            setFormData({ ...formData, parameter3: val })
                                        }
                                        className={styles.formItem} />

                                    <TextField
                                        name="observation3"
                                        label="Observation"
                                        value={formData?.observation3 || ""}
                                        onChange={(val) =>
                                            setFormData({ ...formData, observation3: val })
                                        }
                                        className={styles.formItem} />

                                    <TextField
                                        name="parameter4"
                                        label="Parameter4"
                                        value={formData?.parameter4 || ""}
                                        onChange={(val) =>
                                            setFormData({ ...formData, parameter4: val })
                                        }
                                        className={styles.formItem} />

                                    <TextField
                                        name="observation4"
                                        label="Observation"
                                        value={formData?.observation4 || ""}
                                        onChange={(val) =>
                                            setFormData({ ...formData, observation4: val })
                                        }
                                        className={styles.formItem} />

                                    <TextField
                                        name="parameter5"
                                        label="Parameter5"
                                        value={formData?.parameter5 || ""}
                                        onChange={(val) =>
                                            setFormData({ ...formData, parameter5: val })
                                        }
                                        className={styles.formItem} />

                                    <TextField
                                        name="observation5"
                                        label="Observation"
                                        value={formData?.observation5 || ""}
                                        onChange={(val) =>
                                            setFormData({ ...formData, observation5: val })
                                        }
                                        className={styles.formItem} />

                                    <div className={styles.formItemNumber}>
                                        <label>Yield(t/ha):</label>
                                        <DecimalNumber
                                            value={formData?.oftYield || 0}
                                            onChange={(val) => setFormData({ ...formData, oftYield: val })}
                                            min={0}
                                            step={0.1}
                                        />
                                    </div>

                                    <div className={styles.formItemNumber}>
                                        <label>Gross Cost:</label>

                                        <NumberField
                                            value={formData?.grossCost || 0}
                                            onChange={(val) =>
                                                setFormData({ ...formData, grossCost: val })
                                            }
                                            min={0}
                                            step={1}
                                        />
                                    </div>

                                    <div className={styles.formItemNumber}>
                                        <label>Gross Returns:</label>

                                        <NumberField
                                            value={formData?.grossReturns || 0}
                                            onChange={(val) =>
                                                setFormData({ ...formData, grossReturns: val })
                                            }
                                            min={0}
                                            step={1}
                                        />
                                    </div>

                                    <div className={styles.formItemNumber}>
                                        <label>Net Returns:</label>

                                        <NumberField
                                            value={formData?.netReturns || 0}
                                            onChange={(val) =>
                                                setFormData({ ...formData, netReturns: val })
                                            }
                                            min={0}
                                            step={1}
                                        />
                                    </div>



                                </div>
                            </>
                        )}
                    </div>

                </>
            )} */}
        </>
    )
}

export default Result