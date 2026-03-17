/* eslint-disable */
import { createContext, useState } from "react";
import { getDateFromString } from "./utils/utils";

export const AppContext = createContext({
  currentDate: new Date(),
  setCurrentDate: (value) => {},
  currentDateStr: "",
  isDateValid: false,
  totalCalories: 0,
  setTotalCalories: (value) => {},
});

function AppContextProvider(props) {
  const { children } = props;
  const [currentDate, setCurrentDate] = useState(new Date());
  const [totalCalories, setTotalCalories] = useState(0);

  const updateCurrentDate = (value) => {
    setCurrentDate(getDateFromString(value));
  };

  const currentDateStr = !!currentDate
    ? currentDate.toISOString().split("T")[0]
    : "";

  return (
    <AppContext.Provider
      value={{
        currentDate,
        setCurrentDate: updateCurrentDate,
        currentDateStr,
        isDateValid: !!currentDateStr,
        totalCalories,
        setTotalCalories,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export default AppContextProvider;
