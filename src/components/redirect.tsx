import { useLocation } from "wouter";
import { DEFAULT_YEAR } from "../constants";

export default function Redirect() {
  const [_, navigate] = useLocation();

  navigate(`/${DEFAULT_YEAR}`);
  return <></>;
}
