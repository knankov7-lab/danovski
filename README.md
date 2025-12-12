# React Props Exercise

Този проект показва предаване на данни чрез пропъртита (props) от родителски към дъщерни компоненти в просто React приложение (Vite).

Как да стартирате:

```bash
npm install
npm run dev
```

Структура на компонентите:

- `src/App.jsx` - коренов компонент (с дефиниран масив `posts`)
- `src/components/Header.jsx`
- `src/components/Main.jsx`
- `src/components/Sidebar.jsx`
- `src/components/Content.jsx`
- `src/components/PostList.jsx`
- `src/components/PostItem.jsx`
- `src/components/Footer.jsx`

Описание:

`App.jsx` предава `posts` като проп към `Main`, който ги предава към `Content`, после към `PostList`, и накрая всяка статия се показва от `PostItem`.

Допълнително:

Ако искате да създадете проекта чрез Vite вместо да използвате тези файлове, изпълнете:

```bash
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev
```
# danovski
zadachi danovski
