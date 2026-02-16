import { useState } from "react";
import type { ScrollPosition, UseWindowScroll } from "./types";
import { useWindowEvent } from "./useWindowEvent";

export const useWindowScroll = (): UseWindowScroll => {
	const [scroll, setScroll] = useState({ x: 0, y: 0 });

	useWindowEvent("scroll", () => {
		setScroll({
			x: window.scrollX,
			y: window.scrollY,
		});
	});

	const scrollTo = (options: ScrollPosition) => {
		window.scrollTo({
			top: options.y,
			left: options.x,
		});
	};

	return [scroll, scrollTo];
};
