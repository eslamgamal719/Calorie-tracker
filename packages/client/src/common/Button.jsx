import styles from "./Button.module.css";
import { memo } from "react";

export const Button = memo((props) => {
  const { variant, children, ...rest } = props;

  return (
    <button {...rest} className={styles[variant]}>
      {children}
    </button>
  );
});
