export type ScrollPosition = {
	x?: number;
	y?: number;
};

export type UseWindowScroll = [
	scroll: ScrollPosition,
	scrollTo: (options: ScrollPosition) => void,
];

export type UseWindowEvent = (
	type: string,
	listener: EventListenerOrEventListenerObject,
	options?: boolean | AddEventListenerOptions,
) => void;
