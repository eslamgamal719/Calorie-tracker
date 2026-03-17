/* eslint-disable */
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

export function useNavigateAfterCountDown(startCount, redirctLink) {
  const [counter, setCounter] = useState(startCount);
  const intervalHandler = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    if (counter === 0) {
      clearInterval(intervalHandler.current);
      navigate(redirctLink);
    }
  }, [counter]);

  useEffect(() => {
    intervalHandler.current = setInterval(() => {
      setCounter((prev) => prev - 1);
    }, 1000);

    return () => {
      clearInterval(intervalHandler.current);
    };
  }, []);

  return counter;
}
