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

## Структура проекта

```text
kr5-react-shop/
├── public/
│   └── images/
├── src/
│   ├── components/
│   │   ├── CatalogControls.jsx
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── ProductCard.jsx
│   │   └── ProductList.jsx
│   ├── data/
│   │   └── products.js
│   ├── pages/
│   │   └── CatalogPage.jsx
│   ├── utils/
│   │   └── productUtils.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── README.md
└── package.json
```
