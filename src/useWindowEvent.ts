import { useEffect } from "react";
import type { UseWindowEvent } from "./types";

export const useWindowEvent: UseWindowEvent = (type, listener, options) => {
	useEffect(() => {
		if (typeof window !== "undefined") {
			window.addEventListener(type, listener, options);
			return () => window.removeEventListener(type, listener, options);
		}
	}, [type, listener]);
};
