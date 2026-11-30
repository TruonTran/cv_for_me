import { useContext } from "react";
import { LangCtx } from "./context";

export const useLang = () => useContext(LangCtx);