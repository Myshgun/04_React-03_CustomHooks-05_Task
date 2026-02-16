import { useWindowScroll } from "./useWindowScroll";

import "./App.css";

function App() {
	const [scroll, scrollTo] = useWindowScroll();

	return (
		<div>
			<p>
				Scroll position x: {scroll.x}, y: {scroll.y}
			</p>
			<div style={{ margin: "1000px 0" }}>Content for scroll</div>
			<p>
				Scroll position x: {scroll.x}, y: {scroll.y}
			</p>
			<button onClick={() => scrollTo({ y: 0 })}>Scroll to top</button>
		</div>
	);
}

export default App;
