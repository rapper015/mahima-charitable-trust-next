"use client";

import ModalBase from "@/components/Modal/ModalBase";
import store from "@/store/Store";
import { Provider } from "react-redux";

export function Providers({ children }) {
    return <Provider store={store}>{children}<ModalBase /></Provider>;
}
