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

## Структура проекта

```text
kr5-react-shop/
├── public/
│   └── images/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── ProductCard.jsx
│   │   └── ProductList.jsx
│   ├── data/
│   │   └── products.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── README.md
└── package.json
```
