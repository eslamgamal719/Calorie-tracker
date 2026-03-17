import { useContext } from "react";
import Record from "./Record";
import styles from "./RecordList.module.css";
import { AppContext } from "../../AppContext";
import { Link } from "react-router-dom";
import { TextContent } from "@root/common";

export function RecordList(props) {
  const { totalCalories } = useContext(AppContext);
  const result = props.records.length ? (
    <ul className={styles["record-list"]}>
      {props.records.map((record) => (
        <li className={styles["list-item"]} key={record.id}>
          <Link to={`${record.id}`}>
            <Record {...record} refresh={props.refresh} />
          </Link>
        </li>
      ))}
    </ul>
  ) : (
    <TextContent value="No records found for this date" />
  );
  return (
    <>
      {result}
      <label htmlFor="">Total Calories: {totalCalories}</label>
    </>
  );
}
