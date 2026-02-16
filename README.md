# `useWindowScroll` - React Hook для отслеживания и управления прокруткой окна

Кастомный React хук для получения текущей позиции прокрутки окна и программного скролла. Автоматически обновляется при прокрутке через хук `useWindowEvent`.

## Установка и запуск

```bash
# Клонировать репозиторий
git clone https://github.com/ваш-юзернейм/репозиторий.git

# Перейти в папку проекта
cd репозиторий

# Установить зависимости
npm install

# Запустить проект (Vite)
npm run dev
```

## Файлы хука

### `useWindowScroll.ts`

```typescript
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
```

### `useWindowEvent.ts`

```typescript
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
```

### `types.ts`

```typescript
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
```

## Использование

```tsx
import { useWindowScroll } from "./useWindowScroll";

function App() {
	const [scroll, scrollTo] = useWindowScroll();

	return (
		<div>
			<p>
				Scroll position x: {scroll.x}, y: {scroll.y}
			</p>

			<div style={{ margin: "1000px 0" }}>Контент для прокрутки</div>

			<p>
				Scroll position x: {scroll.x}, y: {scroll.y}
			</p>

			<button onClick={() => scrollTo({ y: 0 })}>Scroll to top</button>
		</div>
	);
}

export default App;
```

## API хука

### Возвращаемое значение

Хук возвращает кортеж (массив) из двух элементов:

```typescript
const [scroll, scrollTo] = useWindowScroll();
```

| Элемент    | Тип                                             | Описание                          |
| ---------- | ----------------------------------------------- | --------------------------------- |
| `scroll`   | `{ x: number, y: number }`                      | Текущая позиция прокрутки         |
| `scrollTo` | `(options: { x?: number, y?: number }) => void` | Функция для программной прокрутки |

### Параметры scrollTo

```typescript
// Прокрутка к определенной позиции по Y
scrollTo({ y: 500 });

// Прокрутка к определенной позиции по X
scrollTo({ x: 100 });

// Прокрутка по обеим осям
scrollTo({ x: 50, y: 300 });

// Прокрутка в начало страницы
scrollTo({ y: 0 });
```

## Как это работает

1. **Инициализация**: При первом рендере хук создает состояние `scroll` с начальными значениями `{ x: 0, y: 0 }`
2. **Подписка на события**: Использует `useWindowEvent` для добавления слушателя события `scroll`
3. **Обновление состояния**: При прокрутке окна обновляются значения `x` и `y` через `window.scrollX` и `window.scrollY`
4. **Управление прокруткой**: Функция `scrollTo` принимает объект с полями `x`/`y` и преобразует их в `top`/`left` для `window.scrollTo`
5. **Очистка**: `useWindowEvent` автоматически удаляет слушатель при размонтировании

## Особенности

✅ **Отслеживание прокрутки**: Автоматически обновляет координаты при скролле
✅ **Управление скроллом**: Функция `scrollTo` для программной прокрутки
✅ **Интуитивный API**: Использует `x`/`y` вместо `top`/`left`
✅ **Переиспользование**: Использует общий хук `useWindowEvent`
✅ **TypeScript**: Полная типизация
✅ **Автоочистка**: Слушатели событий удаляются при размонтировании

## Зависимости

- `useWindowEvent` - общий хук для работы с событиями окна

## Примеры

### 1. Отслеживание позиции скролла

```tsx
function ScrollIndicator() {
	const [scroll] = useWindowScroll();

	const scrollPercentage =
		(scroll.y /
			(document.documentElement.scrollHeight - window.innerHeight)) *
		100;

	return (
		<div
			style={{
				position: "fixed",
				top: 0,
				left: 0,
				width: `${scrollPercentage}%`,
				height: "4px",
				background: "blue",
			}}
		/>
	);
}
```

### 2. Кнопка "Наверх"

```tsx
function ScrollToTopButton() {
	const [scroll, scrollTo] = useWindowScroll();

	if (scroll.y < 300) return null;

	return (
		<button
			onClick={() => scrollTo({ y: 0 })}
			style={{
				position: "fixed",
				bottom: "20px",
				right: "20px",
			}}
		>
			↑ Наверх
		</button>
	);
}
```

### 3. Бесконечная прокрутка

```tsx
function InfiniteScroll() {
	const [scroll] = useWindowScroll();
	const [page, setPage] = useState(1);

	useEffect(() => {
		const nearBottom =
			scroll.y + window.innerHeight >=
			document.documentElement.scrollHeight - 100;

		if (nearBottom) {
			setPage((p) => p + 1);
			// Загрузить следующие данные
		}
	}, [scroll.y]);

	return <div>Страница {page}</div>;
}
```

### 4. Плавная прокрутка к элементу

```tsx
function SmoothScroll() {
	const [, scrollTo] = useWindowScroll();

	const scrollToSection = (elementId: string) => {
		const element = document.getElementById(elementId);
		if (element) {
			const y = element.getBoundingClientRect().top + window.scrollY;
			scrollTo({ y });
		}
	};

	return (
		<div>
			<button onClick={() => scrollToSection("section1")}>
				К разделу 1
			</button>
			<div id="section1">Раздел 1</div>
		</div>
	);
}
```

## Ограничения

⚠️ **Только для window**: Хук работает только с прокруткой окна, не с отдельными элементами
⚠️ **Нет поддержки behavior**: Для плавной прокрутки используйте `scrollTo({ y: 0, behavior: 'smooth' })` напрямую

## Лицензия

MIT License

Copyright (c) 2024 mexanoid11@mail.ru

Данная лицензия разрешает лицам, получившим копию данного программного обеспечения и сопутствующей документации (в дальнейшем именуемыми «Программное Обеспечение»), безвозмездно использовать Программное Обеспечение без ограничений, включая неограниченное право на использование, копирование, изменение, слияние, публикацию, распространение, сублицензирование и/или продажу копий Программного Обеспечения, а также лицам, которым предоставляется данное Программное Обеспечение, при соблюдении следующих условий:

Указанное выше уведомление об авторском праве и данные условия должны быть включены во все копии или значимые части данного Программного Обеспечения.

ДАННОЕ ПРОГРАММНОЕ ОБЕСПЕЧЕНИЕ ПРЕДОСТАВЛЯЕТСЯ «КАК ЕСТЬ», БЕЗ КАКИХ-ЛИБО ГАРАНТИЙ, ЯВНО ВЫРАЖЕННЫХ ИЛИ ПОДРАЗУМЕВАЕМЫХ, ВКЛЮЧАЯ ГАРАНТИИ ТОВАРНОЙ ПРИГОДНОСТИ, СООТВЕТСТВИЯ ПО ЕГО КОНКРЕТНОМУ НАЗНАЧЕНИЮ И ОТСУТСТВИЯ НАРУШЕНИЙ, НО НЕ ОГРАНИЧИВАЯСЬ ИМИ. НИ В КАКОМ СЛУЧАЕ АВТОРЫ ИЛИ ПРАВООБЛАДАТЕЛИ НЕ НЕСУТ ОТВЕТСТВЕННОСТИ ПО КАКИМ-ЛИБО ИСКАМ, ЗА УЩЕРБ ИЛИ ПО ИНЫМ ТРЕБОВАНИЯМ, В ТОМ ЧИСЛЕ, ПРИ ДЕЙСТВИИ КОНТРАКТА, ДЕЛИКТЕ ИЛИ ИНОЙ СИТУАЦИИ, ВОЗНИКШИМ ИЗ-ЗА ИСПОЛЬЗОВАНИЯ ПРОГРАММНОГО ОБЕСПЕЧЕНИЯ ИЛИ ИНЫХ ДЕЙСТВИЙ С ПРОГРАММНЫМ ОБЕСПЕЧЕНИЕМ.
