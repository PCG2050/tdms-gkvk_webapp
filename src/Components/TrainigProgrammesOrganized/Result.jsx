import React, { useState, useContext } from "react";
import { TableSchema } from "./TableSchema";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import styles from "/src/Styles/Training.module.css";
import { Controller, useForm } from "react-hook-form";
import NumberField from "../../Layouts/NumberField";
import { LoginUserContext } from "/src/Components/Authentication/LoginUserContext";
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";

const Result = ({ formData }) => {
    const schemaObj = TableSchema[formData.category] || { columns: [], tableLabel: "" };
    const schema = schemaObj.columns;
    const tableLabel = schemaObj.tableLabel;

    const { institute } = useContext(LoginUserContext);

    const [data, setData] = useState([]);
    const { control } = useForm();
    const [dialogOpen, setDialogOpen] = useState(false);
    const [rowData, setRowData] = useState({});
    const [editIndex, setEditIndex] = useState(null);

    const openAddDialog = () => {
        const initialRow = {};
        schema.forEach(col => initialRow[col.name] = col.type === "number" ? 0 : "");
        setRowData(initialRow);
        setEditIndex(null);
        setDialogOpen(true);
    };

    const handleSave = () => {
        if (editIndex !== null) {
            const updated = [...data];
            updated[editIndex] = rowData;
            setData(updated);
        } else {
            setData([...data, rowData]);
        }
        setDialogOpen(false);
    };

    const handleDelete = (index) => {
        setData(data.filter((_, i) => i !== index));
    };

    // --- Excel download ---
    const handleDownloadExcel = async () => {
        if (data.length === 0) {
            alert("No data to download!");
            return;
        }

        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet(tableLabel || "Sheet1");

        // Add headers
        worksheet.addRow(["Sl No", ...schema.map(col => col.label)]);

        // Add data rows
        data.forEach((row, i) => {
            const rowValues = [
                i + 1,
                ...schema.map(col => row[col.name] ?? "") // fallback to empty string
            ];
            worksheet.addRow(rowValues);
        });


        // Optional: make headers bold
        worksheet.getRow(1).eachCell(cell => {
            cell.font = { bold: true };
        });

        // Adjust column widths
        worksheet.columns.forEach((col, idx) => {
            const maxLength = Math.max(
                ...worksheet.getColumn(idx + 1).values.map(v => (v ? v.toString().length : 10))
            );
            col.width = Math.min(maxLength + 2, 30); // max width 30
        });

        // Save as file
        const buffer = await workbook.xlsx.writeBuffer();
        const blob = new Blob([buffer], { type: "application/octet-stream" });
        saveAs(blob, `${tableLabel || "Result"}_${new Date().toISOString().slice(0, 10)}.xlsx`);
    };

    return (
        <div className={`${styles.borderFields} ${styles.tabContent}`}>
            <div className={styles.formItem}>
                <div className={styles.formGroup5}>
                    <div className={styles.formItem5Label}>
                        {tableLabel && <label style={{ fontSize: "1.4em" }} >{tableLabel}</label>}
                        <button className={styles.dialogbtn} onClick={openAddDialog}>
                            <FaPlus className={styles.plusIcon} /> Add
                        </button>
                    </div>

                    {/* Table */}
                    <div className={styles.tableWrapper}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>Sl No</th>
                                    {schema.map(col => <th key={col.name} style={{ maxWidth: "3em" }}>{col.label}</th>)}
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.length > 0 ? (
                                    data.map((row, i) => (
                                        <tr key={i}>
                                            <td>{i + 1}</td>
                                            {schema.map(col => <td key={col.name}>{row[col.name]}</td>)}
                                            <td>
                                                <FaEdit
                                                    onClick={() => { setRowData(row); setEditIndex(i); setDialogOpen(true); }}
                                                    style={{ color: "#28a745", cursor: "pointer", marginRight: "10px" }}
                                                />
                                                <FaTrash
                                                    onClick={() => handleDelete(i)}
                                                    style={{ color: "red", cursor: "pointer" }}
                                                />
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={schema.length + 2} style={{ textAlign: "center", padding: "10px", color: "rgb(81, 70, 180)" }}>
                                            No data added yet
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Download Excel */}
                    {data.length > 0 && (
                        <div className={styles.formItem5Label}>
                            <button
                                className={styles.dialogbtn}
                                onClick={handleDownloadExcel}
                                // className={styles.continueButton}
                                style={{padding: '0.5em'}}
                            >
                                Download Excel
                            </button>
                        </div>
                    )}

                    {/* Dialog */}
                    {dialogOpen && (
                        <div className={styles.dialogOverlay}>
                            <div className={styles.dialogBox}>
                                <div className={styles.formGroup5}>
                                    <div className={`${styles.formItem} ${styles.paddingDialog}`}>
                                        <label style={{ fontSize: "22px", textAlign: "center" }}>{editIndex !== null ? "Edit" : "Add"} </label>
                                        {schema.map(col => (
                                            <div className={`${styles.formItem}`} style={{ marginLeft: "5em" }} key={col.name}>
                                                <label>{col.label}</label>
                                                {col.type === "text" && (
                                                    <input type="text" value={rowData[col.name]} onChange={e => setRowData({ ...rowData, [col.name]: e.target.value })} />
                                                )}
                                                {col.type === "number" && (
                                                    <NumberField
                                                        value={rowData[col.name]}
                                                        onChange={(val) => setRowData({ ...rowData, [col.name]: val })}
                                                    />
                                                )}
                                                {col.type === "dropdown" && (
                                                    <Controller
                                                        name={col.name}
                                                        control={control}
                                                        defaultValue={rowData[col.name] || ""}
                                                        render={({ field }) => (
                                                            <select
                                                                {...field}
                                                                onChange={(e) => {
                                                                    field.onChange(e);
                                                                    setRowData({ ...rowData, [col.name]: e.target.value });
                                                                }}
                                                            >
                                                                <option value="">-- Select --</option>
                                                                {col.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                                            </select>
                                                        )}
                                                    />
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className={styles.backContinueBtn}>
                                    <button className={styles.continueButton} onClick={() => setDialogOpen(false)}>Cancel</button>
                                    <button className={styles.continueButton} onClick={handleSave}>{editIndex !== null ? "Save" : "Add"}</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Result;
