import React from "react";

export default function Input(
    {id, name, type, placeholder, mandatory,value,onChange}
) {
    return(
        <div className="form-input">

            <label htmlFor={id}>
                {mandatory ? <span>*</span> : ""} {name}
            </label>

            <input
            value={value}
            type={type}
            name={name.toLowerCase()}
            id={id}
            onChange={onChange}
            placeholder={placeholder}
            required={mandatory}
            />

        </div>
    )
}