import React, { useState } from "react";
import ErrorConstants from "../../constants/errorConstants.js";

const EntryControl = ({
    label,
    entryStyleClassName = "entry-control",
    placeholder,
    value = "",
    type = "text",
    isRequired = false,
    minLength,
    maxLength,
    regex,
    onChange,
}) => {

    const [error, setError] = useState("");

    // Validate input value
    const validateInput = (inputValue) => {

        inputValue = String(inputValue ?? "");

        const trimmedValue = inputValue.trim();

        // 1. Required validation
       if (isRequired && trimmedValue === "") {
            return ErrorConstants.FIELD_REQUIRED;
        }

        // Skip remaining validations if optional and empty
        if (trimmedValue === "") {
            return "";
        }

        // 2. Minimum length validation
        if (minLength != null && inputValue.length < minLength) {
            return ErrorConstants.MIN_LENGTH.replace("{0}", minLength);
        }

        // 3. Maximum length validation
        if (maxLength != null && inputValue.length > maxLength) {
            return ErrorConstants.MAX_LENGTH.replace("{0}", maxLength);
        }

        // 4. Regex validation
        if (regex) {
            const pattern = regex instanceof RegExp
                ? new RegExp(regex.source, regex.flags.replace(/[gy]/g, ""))
                : new RegExp(regex);

            if (!pattern.test(inputValue)) {
                return ErrorConstants.INVALID_EMAIL;
            }
        }

        return "";
    };

    // Handle input changes
    const handleChange = (e) => {

        let inputValue = e.target.value;

        // Text: Remove numbers
        if (type === "text") {
            inputValue = inputValue.replace(/[0-9]/g, "");
        }
        else if (type === "number") {
            inputValue = inputValue.replace(/[^0-9]/g, "");
        }
        else if (type === "email") {
            inputValue = inputValue.replace(/[^a-zA-Z0-9._%+@-]/g, "");
        }

        // Apply maximum length
        if (maxLength != null) {
            inputValue = inputValue.slice(0, maxLength);
        }

        // Validate input
        setError(validateInput(inputValue));

        // Update parent component
        onChange?.(inputValue);
    };

    // Validate on blur
    const handleBlur = () => {
        setError(validateInput(value));
    };

    return (
        <div className="emp-form-controls-full-expand">

            <label className="horizontalStartLabel">
                {label}
            </label>

            <input
                type="text"
                inputMode={type === "number" ? "numeric" : "text"}
                className={entryStyleClassName}
                placeholder={placeholder}
                value={value ?? ""}
                maxLength={maxLength}
                onChange={handleChange}
                onBlur={handleBlur}
            />

            {error && (
                <label className="errorLabel">
                    {error}
                </label>
            )}

        </div>
    );
};

export default EntryControl;
