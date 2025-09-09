import React from 'react'
import styles from "/src/styles/Training.module.css";

const Recommendation = ({ formData = {}, setFormData }) => {
    return (
        <>
            <div className={`${styles.borderFields} ${styles.tabContent}`} >
                <div className={` ${styles.formGroup2}`} >

                    <div className={styles.formItem3}>
                        <label htmlFor='problemsIdentified' > Problems Identified
                        </label>
                        <textarea value={formData.problemsIdentified}
                            style={{ height: "120px", width: "100%" }}
                            onChange={(e) => {
                                const text = e.target.value;
                                const words = text.trim().split(/\s+/);
                                if (words.length <= 500) {
                                    setFormData({
                                        ...formData,
                                        problemsIdentified: text,
                                    });
                                }
                            }
                            } placeholder='Enter up to 500 words'></textarea>

                    </div>

                    <div className={styles.formItem3}>
                        <label htmlFor='recommendation' > Recommendation
                        </label>
                        <textarea value={formData.recommendation}
                            style={{ height: "120px", width: "100%" }}
                            onChange={(e) => {
                                const text = e.target.value;
                                const words = text.trim().split(/\s+/);
                                if (words.length <= 500) {
                                    setFormData({
                                        ...formData,
                                        recommendation: text,
                                    });
                                }
                            }
                            } placeholder='Enter up to 500 words'></textarea>

                    </div>

                    <div className={styles.formItem3}>
                        <label htmlFor='actionTaken' > Action Taken
                        </label>
                        <textarea value={formData.actionTaken}
                            style={{ height: "120px", width: "100%" }}
                            onChange={(e) => {
                                const text = e.target.value;
                                const words = text.trim().split(/\s+/);
                                if (words.length <= 500) {
                                    setFormData({
                                        ...formData,
                                        actionTaken: text,
                                    });
                                }
                            }
                            } placeholder='Enter up to 500 words'></textarea>

                    </div>

                    <div className={styles.formItem3}>
                        <label htmlFor='significantAchievement' > Significant Achievement
                        </label>
                        <textarea value={formData.significantAchievement}
                            style={{ height: "120px", width: "100%" }}
                            onChange={(e) => {
                                const text = e.target.value;
                                const words = text.trim().split(/\s+/);
                                if (words.length <= 500) {
                                    setFormData({
                                        ...formData,
                                        significantAchievement: text,
                                    });
                                }
                            }
                            } placeholder='Enter up to 500 words'></textarea>

                    </div>

                    <div className={styles.formItem3}>
                        <label htmlFor='successStories' > Success Stories
                        </label>
                        <textarea value={formData.successStories}
                            style={{ height: "120px", width: "100%" }}
                            onChange={(e) => {
                                const text = e.target.value;
                                const words = text.trim().split(/\s+/);
                                if (words.length <= 500) {
                                    setFormData({
                                        ...formData,
                                        successStories: text,
                                    });
                                }
                            }
                            } placeholder='Enter up to 500 words'></textarea>

                    </div>

                      <div className={styles.formItem3}>
                        <label htmlFor='impactOutcome' > Impact / Outcome
                        </label>
                        <textarea value={formData.impactOutcome}
                            style={{ height: "120px", width: "100%" }}
                            onChange={(e) => {
                                const text = e.target.value;
                                const words = text.trim().split(/\s+/);
                                if (words.length <= 500) {
                                    setFormData({
                                        ...formData,
                                        impactOutcome: text,
                                    });
                                }
                            }
                            } placeholder='Enter up to 500 words'></textarea>

                    </div>



                </div>
            </div>
        </>
    )
}

export default Recommendation