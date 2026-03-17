import { forwardRef } from "react";
import styles from "./FormInput.module.css";

export const FormInput = forwardRef((props, ref) => {
  const { label, id, type, isValid, children, ...rest } = props;
  const element =
    type === "select" ? (
      <select
        id={id}
        ref={ref}
        type={type}
        className={`${styles["form-input"]} ${!isValid ? styles.error : ""}`}
        {...rest}
      >
        {children}
      </select>
    ) : (
      <input
        id={id}
        ref={ref}
        type={type}
        className={`${styles["form-input"]} ${!isValid ? styles.error : ""}`}
        {...rest}
      />
    );
  return (
    <>
      <label htmlFor={id}>{label}:</label>
      {element}
    </>
  );
});
