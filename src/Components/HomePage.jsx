
import { useNavigate } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import styles from "../Styles/HomePage.module.css"; 

export default function HomePage() {
  const navigate = useNavigate();
  const { control, handleSubmit } = useForm();

  const departments = [
    { value: "FTI", label: "Farmers Training Institute (FTI)" },
    { value: "STU", label: "Staff Training Unit (STU)" },
    { value: "FIU", label: "Farm Information Unit (FIU)" },
    { value: "IBTandVA", label: "Institute of Baking Technology and Value Addition (IBT&VA)" },
    { value: "ATIC", label: "Agricultural Technology Information Centre (ATIC)" },
    { value: "DEU", label: "Distance Education Unit (DEU)" },
    { value: "ASM", label: "Agricultural Sciences Museum (ASM)" },
    { value: "NAEP", label: "National Agriculture Extension Project (NAEP)" },
    { value: "EDU", label: "Extension Education Units (EDU)" },
    { value: "KVKS", label: "Krishi Vigyan Kendras (KVKS)" },
  ];

  const onSubmit = (data) => {
    if (!data.department) {
      alert("Please select a department first.");
      return;
    }
    if (data.department.value === "FTI") {
      navigate("/new-training");
    } else if (data.department.value === "STU") {
      navigate("/staff-training");
    } else if (data.department.value === "FIU"){
      navigate("/fiu");
    } else if (data.department.value === "IBTandVA") {
      navigate("/ibtandva"); 
    } else if (data.department.value === "ATIC") {
      navigate("/atic");
    } else if (data.department.value === "DEU") {
      navigate("/deu");
    } else if (data.department.value === "ASM") {
      navigate("/asm");
    } else if (data.department.value === "NAEP") {
      navigate("/naep");
    }
  };

  return (
    <div className={styles.homePage}>
      <div className={styles.card}>
        <h2 className={styles.heading}>Welcome, UserName</h2>
        <h3 className={styles.subHeading}>Select department to entry data</h3>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div style={{ display: "flex", justifyContent: "center",width:"100%"}}>
          <Controller
            name="department"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                options={departments}
                placeholder="Select Department"
                classNamePrefix="controllerSelect"
                isSearchable
                styles={{
                  control: (base, state) => ({
                    ...base,
                    border: "2px solid #ce5d13",
                    borderRadius: "8px",
                    backgroundColor: "whitesmoke",
                    fontSize: "clamp(0.85rem, 2vw, 1rem)",
                    boxShadow: "none",
                    "&:hover": { borderColor: "#ce5d13" },
                  }),
                  menu: (base) => ({
                    ...base,
                    backgroundColor: "whitesmoke",
                  }),
                }}
              />
                
            )}
          />
</div>
          <div className={styles.buttonRow}>
            <button type="submit" className={styles.buttonIn}>
              Next
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
