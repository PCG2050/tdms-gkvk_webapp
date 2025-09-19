import React from 'react'

const TextField = ({ value, onChange, placeholder, label, className = "",
    style = {},
}) => {
    return (
        <>
            <div className= {className} style={style}>
                <label>{label}</label>
                <input
                    type='text'
                    value={value ?? ""}
                    onChange={(e) => onChange(e.target.value)} 
                     placeholder={`Enter ${label?.toLowerCase() || "value"}`}
                />
            </div>

        </>
    )
}

export default TextField