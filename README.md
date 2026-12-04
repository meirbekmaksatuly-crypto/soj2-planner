# Оқу жоспарлаушы + Онлайн тапсырмалар (СӨЖ №2)

СӨЖ №1 сайтына REST API арқылы деректер алатын жаңа бөлім қосылды.

## Жаңа бөлім
`online.html` + `js/online.js`: тестілік [JSONPlaceholder](https://jsonplaceholder.typicode.com/) API-ден тапсырмалар тізімін жүктейді.
- `GET /todos?userId={1..5}&completed={true|false}`: тізім (сұраныс параметрлері API-ге жіберіледі);
- `GET /todos/{id}`: таңдалған жазбаның толық мәліметі;
- мәтін бойынша іздеу (клиент жағында), «Жоспарға қосу» батырмасы жергілікті тапсырмалар тізіміне қосады;
- жүктелу, бос нәтиже, желілік қате және HTTP қатесі күйлері, «Қайталап көру» және резервтік `data/todos.json`.

## Файлдар
`index.html`, `tasks.html`, `contact.html`, `online.html`, `css/style.css`, `js/script.js`, `js/online.js`, `data/todos.json`, `images/logo.svg`

## Іске қосу
`fetch()` файлдық жолмен (`file://`) жұмыс істемейді:
```
python -m http.server 8000
```
Содан кейін `http://localhost:8000` ашыңыз.

## Қауіпсіздік
Сыртқы мәтін `textContent` арқылы шығады, `innerHTML` қолданылмайды; іздеу жолы тексеріледі; құпия кілттер жоқ.

## Git және жариялау (GitHub Pages)
1. `git init`, `git add .`, `git commit -m "Жоба құрылымы"`
2. Келесі commit-тер: `API интеграциясы`, `Тексеру және түзету`
3. `git remote add origin <URL>`, `git push -u origin main`
4. Settings → Pages → Branch: `main`, `/ (root)` → Save. Сайт `https://<логин>.github.io/<репозиторий>/` мекенжайында ашылады.
API: JSONPlaceholder todos (GET)
API: JSONPlaceholder todos (GET)
Testing done in browser DevTools
