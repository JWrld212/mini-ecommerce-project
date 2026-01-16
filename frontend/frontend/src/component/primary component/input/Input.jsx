import React from "react";

const Input = React.forwardRef(
  (
    { name, type = "text", placeholder, className = "", value, onChange, style, ...rest },
    ref
  ) => {
    const combinedClassName =
      typeof style === "string"
        ? `w-full p-3 border border-gray-300 rounded-md outline-none focus:border-blue-500 transition duration-200 ${className} ${style}`
        : `w-full p-3 border border-gray-300 rounded-md outline-none focus:border-blue-500 transition duration-200 ${className}`;

    return (
      <input
        ref={ref}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={combinedClassName}
        // only apply real style object if it’s not a string
        {...(typeof style === "object" ? { style } : {})}
        {...rest}
      />
    );
  }
);

Input.displayName = "Input";

export default Input;
