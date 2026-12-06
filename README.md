# DeviceHub — SPA-версия на React (kr5-react-shop)

## Контрольная работа №5

Тема: «Компонентная frontend-разработка на React или Vue с подготовкой проекта к подключению backend API».

Студент: **Чукалов Егор, группа ЭФБО-03-25**.

Проект продолжает интернет-магазин компьютерной периферии DeviceHub из КР №1–4.
Товары, изображения и палитра перенесены из `kr4-js-shop`.

## Как запустить

```bash
npm install
npm run dev
```

Открыть адрес, который покажет Vite (обычно http://localhost:5173).

## Практическая работа №19

- создан проект `kr5-react-shop` через Vite (шаблон React);
- очищен демонстрационный шаблон;
- товары DeviceHub (10 шт.) вынесены в `src/data/products.js`;
- созданы компоненты `Header`, `Footer`, `ProductCard`, `ProductList`;
- данные передаются в компоненты через props;
- список товаров выводится через `map()` с `key={product.id}`;
- изображения лежат в `public/images`.

## Практическая работа №20

- создана страница `CatalogPage`, она хранит состояние каталога через `useState`:
  `searchQuery`, `selectedCategory`, `sortType`, `addedCount`;
- создан компонент `CatalogControls`: поле поиска и два списка, все поля контролируемые
  (`value` + `onChange`), значения и обработчики приходят через props;
- функции поиска, фильтрации и сортировки вынесены в `src/utils/productUtils.js`,
  они не зависят от React и сортируют копию массива;
- выводится количество найденных товаров и пустое состояние;
- в карточке есть кнопка «Добавить», карточка вызывает `onAddToCart` из родителя;
- добавлен счётчик добавленных товаров и кнопка «Сбросить фильтры».

## Практическая работа №21

- создана страница `OrderPage` с controlled-формой: значения полей хранятся в объекте
  `formData`, один обработчик `handleFieldChange` обновляет поле по атрибуту `name`;
- создан компонент `FormField`: `label` связан с полем через `htmlFor`, ошибка выводится
  под полем, у поля ставятся `aria-invalid` и `aria-describedby`;
- валидация вынесена в `src/utils/formValidation.js`, функция возвращает объект ошибок;
- ошибки показываются после первой попытки отправки, `alert()` не используется;
- черновик формы сохраняется в `localStorage` через `useEffect` при каждом изменении
  `formData`, а читается один раз функцией-инициализатором `useState(loadDraft)`.
  Так черновик не перезаписывается пустой формой при первом рендере (в режиме
  `StrictMode` эффекты в разработке запускаются дважды);
- счётчик добавленных товаров тоже сохраняется в `localStorage`.

## Практическая работа №22

- установлен `react-router-dom`, приложение обёрнуто в `BrowserRouter`;
- в `App.jsx` настроены маршруты `Routes` / `Route`:

| Маршрут | Страница | Назначение |
|---|---|---|
| `/` | `HomePage` | главная: hero, преимущества, популярные товары |
| `/catalog` | `CatalogPage` | каталог с поиском, фильтром и сортировкой |
| `/catalog/:productId` | `ProductPage` | подробная страница товара |
| `/order` | `OrderPage` | форма заявки |
| `/cart` | `CartPage` | корзина (пока заготовка) |
| `*` | `NotFoundPage` | страница 404 |

- навигация в шапке сделана через `NavLink`, у активной ссылки свой стиль,
  у ссылки «Главная» стоит `end`;
- карточка ведёт на страницу товара через `Link` (название и «Подробнее»);
- `ProductPage` получает `productId` через `useParams()`, переводит его в число и
  ищет товар через `find()`; если товара нет, выводится «Товар не найден»;
- переходы происходят без перезагрузки страницы.

## Практическая работа №23

- товары перенесены из `src/data/products.js` в `public/products.json`
  (файл удалён, чтобы данные не дублировались); названия категорий остались
  в `src/data/categories.js`;
- создан API-слой `src/api/productsApi.js`:
  - `requestJson(url, options)` — `fetch`, проверка `response.ok`, разбор JSON;
  - `getProducts(options)` — список товаров;
  - `getProductById(productId, options)` — один товар или `null`;
- компоненты не знают, откуда берутся данные: чтобы перейти на backend, достаточно
  заменить адрес в `productsApi.js` (например, на `/api/products` и `/api/products/:id`);
- `CatalogPage` хранит `products`, `isLoading`, `error`, `reloadKey`, загружает товары
  в `useEffect`, показывает загрузку, ошибку и кнопку «Попробовать снова»;
- `ProductPage` загружает товар по `productId`, отдельно обрабатывает загрузку,
  ошибку и ситуацию «товар не найден»;
- запрос отменяется через `AbortController`, если пользователь ушёл со страницы
  или открыл другой товар; `AbortError` не показывается как ошибка.

Проверка ошибки: временно переименовать `public/products.json` — каталог покажет
сообщение об ошибке и кнопку повторной загрузки.

## Практическая работа №24

- установлены `@mui/material`, `@mui/icons-material`, `@emotion/react`, `@emotion/styled`;
- создана тема `src/theme/muiTheme.js` с палитрой DeviceHub (коричневый `#73482f`,
  тёмный `#00010d`), приложение обёрнуто в `ThemeProvider` и `CssBaseline`;
- `Header` — `AppBar` + `Toolbar`, пункты меню — `Button component={NavLink}`,
  активный раздел подсвечивается по классу `active`, который ставит `NavLink`;
- `ProductCard` — `Card`, `CardMedia`, `Chip` (категория, наличие, рейтинг);
- `CatalogControls` — `TextField` и `Select`, поля по-прежнему контролируемые;
- `FormField` — `TextField`, ошибка выводится через `error` и `helperText`;
- загрузка — `CircularProgress`, ошибки и сообщения формы — `Alert`;
- маршруты и API-слой не изменились, логика осталась в тех же компонентах;
- неиспользуемый `App.css` удалён.

## Структура проекта

```text
kr5-react-shop/
├── public/
│   ├── images/
│   └── products.json
├── src/
│   ├── api/
│   │   └── productsApi.js
│   ├── components/
│   │   ├── CatalogControls.jsx
│   │   ├── FormField.jsx
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── ProductCard.jsx
│   │   └── ProductList.jsx
│   ├── data/
│   │   └── categories.js
│   ├── pages/
│   │   ├── CartPage.jsx
│   │   ├── CatalogPage.jsx
│   │   ├── HomePage.jsx
│   │   ├── NotFoundPage.jsx
│   │   ├── OrderPage.jsx
│   │   └── ProductPage.jsx
│   ├── utils/
│   │   ├── formValidation.js
│   │   └── productUtils.js
│   ├── theme/
│   │   └── muiTheme.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── README.md
└── package.json
```
