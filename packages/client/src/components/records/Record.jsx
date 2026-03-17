/* eslint-disable */
import styles from "./Record.module.css";
import { StyledRecordCell } from "@common/StyledRecordCell";
import { useContext, useEffect } from "react";
import { AppContext } from "../../AppContext";
import { Button } from "@root/common";

function Record(props) {
  const { setTotalCalories: addCalories } = useContext(AppContext);
  if (props.calories < 0) {
    return null;
  }

  useEffect(() => {
    addCalories((prevValue) => prevValue + props.calories);

    return () => {
      addCalories((prevValue) => prevValue - props.calories);
    };
  }, []);

  const deleteHandler = async (event) => {
    event.preventDefault();
    const response = await fetch(`http://localhost:3000/records/${props.id}`, {
      method: "DELETE",
    });

    if (response.ok) {
      props.refresh?.();
    }
  };

  return (
    <ul className={styles.record}>
      <li>{props.meal}</li>
      <li>{props.content}</li>
      <li className={styles["record-calories"]}>
        <StyledRecordCell>{props.calories}</StyledRecordCell>
      </li>
      <Button variant="secondary" onClick={deleteHandler}>
        Delete
      </Button>
    </ul>
  );
}

export default Record;
