import React from "react";

const DialogBoxThree = ({
  isOpen,
  onClose,
  onSave,
  title,
  fields,
  defaultData,
  isTable3,
  isTable4,
  isTable5,
  isTable6,
}) => {
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (defaultData) {
      setFormData(defaultData);
    } else if (fields && fields.length > 0) {
      const initialData = {};
      fields.forEach((f) => {
        initialData[f.name] = "";
      });
      setFormData(initialData);
    } else {
      setFormData({});
    }
  }, [defaultData, fields, isOpen]);

  return <div>DialogBoxThree</div>;
};

export default DialogBoxThree;
