// Задание от Татьяны 14.12:
// Советую начать с задач:

// 1.Дан массив const fruits = ['яблоко', 'банан', 'киви']. Выведи в консоль каждый фрукт с его индексом в формате:
// 0: яблоко
// 1: банан
// 2: киви

// + Решение
// const fruits = ["яблоко", "банан", "киви"];
// for (let i = 0; i < fruits.length; i=i+1) {
//     // console.log(i, ":", fruits[i])
//     console.log(`${i}: ${fruits[i]}`)                                                   // в ${} оборачиваются все переменные. Между ними знаки препинания как есть
// }

// 2. Дан массив const words = ['кот', 'собака', 'слон']. 
// Выведи только те слова, длина которых больше 3 символов. Длину строк можно измерять таким же способом, как и длину массива

// + Решение
// const words = ["кот", "собака", "слон"];
// for (let word of words) {
//     if (word.length > 3) {
//         console.log(word)
//     }
// }                                                                                        // Супер сложно

// 3. Дан массив const arr = [10, 20, 30, 40, 50]. Выведи элементы в обратном порядке.

// + Решение
// const arr = [10,20,30,40,50]
// for (let i = 4; i >= 0; i = i - 1)
// console.log(arr[i])

// 4. Создай пустой массив const result = []. Пройдись for...of по массиву [1, 2, 3, 4, 5] и добавь в result каждый элемент, умноженный на 2. Выведи result.

// + Решение
// const result = []
// const numbers = [1,2,3,4,5]
// for (number of numbers) {
//     console.log(result.push(number) * 2)
// }                                                                        // Супер сложно

// 5. Дан массив const letters = ['a', 'b', 'c']. Через for...of и push собери новую строку-массив, где каждый элемент повторён дважды: ['a','a','b','b','c','c'].

// + Решение
// const letterx2 = []
// const letters = ["a", "b", "c"];
// for (let letter of letters) {
//     letterx2.push(letter, letter)
// }

// console.log(letterx2)                                                       // Супер сложно


// 6. Даны три массива: ['red', 'green'], ['blue'], ['yellow', 'black']. Собери все цвета в один массив через concat.

// + Решение
// const arr1 = ['red', 'green'];
// const arr2 = ['blue'];
// const arr3 = ['yellow', 'black']
// console.log(arr1.concat(arr2, arr3))


// 7. Дан массив const words = ['Привет', 'мир', '!']. Склей в строку через join
// Должно получиться "Привет мир !"

// + Решение 
// const words = ['Привет', 'мир', '!']; 
// console.log(words.join(" "))

// 8. Дан массив ['2024', '01', '15']. Собери дату в формате 
// '2024-01-15' через join

// + Решение 
// const date = ['2024', '01', '15'];
// console.log(date.join("-"))



// Задание от Татьяны 17.12:

// 1. Дан массив const cities = ['Москва', 'Париж', 'Казань', 'Берлин', 'Тверь']. 
// Выведи только те города, которые заканчиваются на мягкий знак (ь). 
// Длину строки можно получить через .length, а последний символ — через city[city.length - 1].

// Решение +
// const cities = ['Москва', 'Париж', 'Казань', 'Берлин', 'Тверь'];
// for (city of cities)

// // console.log(city[0]);

// if (city[city.length -1] === "ь") {
//     console.log(city)
// }




// 2. Создай пустой массив const result = []. Пройдись for...of по массиву [1, 2, 3, 4, 5, 6, 7, 8] и добавь в result:
// - если число чётное — само число,
// - если нечётное — число, умноженное на 100.
// Выведи result. Ожидается: [100, 2, 300, 4, 500, 6, 700, 8].

// Решение +
// const result = [];
// const numbers = [1, 2, 3, 4, 5, 6, 7, 8];

// for (number of numbers) {
//     if (number % 2 === 0) {
//         result.push(number);
//     }
//     else {result.push(number * 100);
//     }                                       // Почему если консоль написать тут, массив множится?
// }

// console.log(result);                        // Почему массив пишется в 2 строки?





// 3. Даны массивы ['a', 'b'] и ['c', 'd']. Собери их через concat в один и склей через join('-'). Ожидается: "a-b-c-d".

// + Решение
// const array1 = ['a', 'b'];
// const array2 = ['c', 'd'];
// let array3 = array1.concat(array2)

// console.log(array3.join("-"));





// 4. Дан массив const tags = ['html', 'css', 'js']. 
// Склей в строку через join(' + '), чтобы получилось: "html + css + js"

// + Решение 
// const tags = ['html', 'css', 'js'];

// console.log(tags.join(" + "));




// Задание от гугла на подобии Таниных

// Вот 30 практических задач по массивам и циклам в таком же стиле, без решений.

// Циклы for, for...of, фильтрация и индексы

// 1. Дан массив const names = ['Анна', 'Олег', 'Алина', 'Игорь', 'Артём']. 
// Выведи в консоль только те имена, которые начинаются на букву 'А'.

// + Решение +
// const names = ['Анна', 'Олег', 'Алина', 'Игорь', 'Артём'];
// for (let firstName of names) {

//     if (firstName[0] === "А") {
//     console.log(firstName) 
//     }
    
// }




// 2. Дан массив const numbers = [12, 5, 8, 130, 44, 3, 25]. 
// Выведи в консоль только те числа, которые больше 10.


// + Решение +
// const numbers = [12, 5, 8, 130, 44, 3, 25];
// for (number of numbers) {
//     if (number > 10) {
//         console.log(number);
//         }
// }




// 3. Дан массив const animals = ['тигр', 'лев', 'медведь', 'волк', 'лиса']. 
// Выведи каждый элемент в формате Элемент №1: тигр (нумерация должна начинаться с 1, а не с 0).


// const animals = ['тигр', 'лев', 'медведь', 'волк', 'лиса'];
// for (let animal of animals) {
//     for (let i = 1; i <= 5; i = i + 1) {
//     console.log(`№ ${i}: ${animal}`);    
//     }
    
// }


// + Решение +
// for (let i = 0; i <=4; i = i+1) {
//     console.log(`№${i+1} ${animals[i]}`);
    
// }

// 4. Дан массив const items = ['стол', 'стул', 'шкаф', 'диван', 'кресло', 'полка']. 
// Выведи только те элементы, которые стоят на чётных индексах (0, 2, 4).


// + Решение +
// const items = ['стол', 'стул', 'шкаф', 'диван', 'кресло', 'полка'];

// for (let i = 0; i <= 5; i = i + 1) {
//     if (i % 2 === 0) {
//         console.log(items[i]);
        
//     }
// }

// 5. Дан массив const prices = [100, 250, 50, 400]. 
// Посчитай сумму всех чисел в массиве с помощью цикла for...of и выведи результат в консоль.


// Решения нет
// const prices = [100, 250, 50, 400];
// for (let price of prices) {
//     console.log(price);
    
// }

// for (let i = 0; i <=3; i = i + 1) {
//     console.log(prices[i] + prices[i+1]);
    
// }



// 6. Дан массив const words = ['дом', 'окно', 'дверь', 'крыша', 'пол']. 
// Выведи только те слова, длина которых равна 4 символам.


// + Решение +
// const words = ['дом', 'окно', 'дверь', 'крыша', 'пол'];
// for (let word of words) {
//     if (word.length === 4) {
//         console.log(word);
        
//     }
// }

// 7. Дан массив const letters = ['x', 'y', 'z', 'w']. 
// Выведи элементы массива в обратном порядке с помощью обычного цикла for.


// + Решение +
// const letters = ['x', 'y', 'z', 'w'];
// for (let i = 3; i >= 0; i = i - 1) {
//     console.log(letters[i]);
    
// }                                                    // Тут был затуп. Написал сначала i = 4 - 1. Получил бесконечный лог. Почему так - вроде понял. Но ты тоже объясни пожалуйста

// 8. Дан массив const temps = [-5, 10, -2, 0, 15, -8, 4]. 
// Выведи только отрицательные числа (меньше 0).


// + Решение +
// const temps = [-5, 10, -2, 0, 15, -8, 4];
// for (let temp of temps) {
//     if (temp < 0) {
//         console.log(temp);
        
//     }
// }

// 9. Дан массив const cities = ['Сочи', 'Омск', 'Тула', 'Чита', 'Пермь']. 
// Выведи только те города, у которых последняя буква 'а'.

// + Решение +
// const cities = ['Сочи', 'Омск', 'Тула', 'Чита', 'Пермь'];
// for (let city of cities) {
//     if (city[city.length - 1] === "а") {
//         console.log(city);
        
//     }
// }                                                           // Был затуп с city.length - 1 === "а". Число сравниваю с буквой. Это я подсмотрел, далее не подсматривал. Заменил на city[city.length - 1] === "а"


// 10. Дан массив const nums = [3, 6, 9, 12, 15, 18]. 
// Выведи в консоль только те числа, которые делятся на 6 без остатка (num % 6 === 0).


// + Решение +
// const nums = [3, 6, 9, 12, 15, 18];
// for (let num of nums) {
//     if (num % 6 === 0) {
//         console.log(num);
        
//     }
// }

// Сборка новых массивов через push и for...of



// 11. Создай пустой массив const squares = []. 
// Пройдись циклом for...of по массиву [2, 3, 4, 5] и добавь в squares квадрат каждого числа. Выведи squares. Ожидается: [4, 9, 16, 25].

// + Решение +
// const squares = [];
// const nums = [2, 3, 4, 5];
// for (let num of nums) {
//     squares.push(num * num);
    
// }

// console.log(squares);





// 12. Дан массив const prices = [100, 200, 300]. 
// Создай новый массив const discounted = [], куда с помощью for...of и push добавь цены со скидкой 10% (умноженные на 0.9). Выведи discounted.

// + Решение +
// const prices = [100, 200, 300];
// const discounted = [];

// for (let price of prices) {
//     discounted.push(price * 0.9);
     
// }

// console.log(discounted);



// 13. Дан массив const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]. 
// Собери в новый массив const evens = [] только чётные числа. Выведи evens.

// + Решение +
// const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// const evens = [];

// for (let num of nums) {
//     if (num % 2 === 0) {
//         evens.push(num)
//     }
// }

// console.log(evens);



// 14. Дан массив const words = ['js', 'html', 'css']. 
// Создай новый массив const upperWords = [] и добавь туда каждое слово в верхнем регистре (используй .toUpperCase()). Ожидается: ['JS', 'HTML', 'CSS'].

// + Решение +
// const words = ['js', 'html', 'css'];
// const upperWords = [];

// for (let word of words) {
//     upperWords.push(word.toUpperCase());
    
// }

// console.log(upperWords);




// 15. Создай пустой массив const result = []. 
// Пройдись по массиву ['да', 'нет', 'да', 'нет'] и добавь в result: вместо 'да' — true, вместо 'нет' — false. Выведи result.

// + Решение +
// const result = [];
// const answers = ['да', 'нет', 'да', 'нет'];
// for (let answer of answers) {
//     if (answer === "да") {
//         result.push("true")
//     }

//     if (answer === "нет") {
//         result.push("false")
//     }
// }

// console.log(result);




// 16. Дан массив const nums = [10, 20, 30]. Создай пустой массив const result = []. 
// Добавь в него каждый элемент исходного массива, а сразу после каждого элемента — число 0. Ожидается: [10, 0, 20, 0, 30, 0].

// + Решение +
// const nums = [10, 20, 30];
// const result = [];

// for (let num of nums) {
//     result.push(num, 0);
    
// }

// console.log(result);                    // Надеялся на ошибку, но вышло то, что нужно)




// 17. Дан массив const raw = [5, -3, 8, -1, 0, -7, 4]. 
// Собери в новый массив const positive = [] только числа больше нуля. Выведи positive.

// + Решение +
// const raw = [5, -3, 8, -1, 0, -7, 4];
// const positive = [];

// for (let oneRaw of raw) {
//     if (oneRaw > 0) {
//         positive.push(oneRaw)
//     }
// }

// console.log(positive);




// 18. Создай пустой массив const result = []. 
// Пройдись for...of по массиву [1, 2, 3, 4, 5, 6] и добавь в result: если число меньше 4 — прибавь к нему 10, иначе — отними 1. Ожидается: [11, 12, 13, 3, 4, 5].


// + Решение +
// const result = [];
// const nums = [1, 2, 3, 4, 5, 6];

// for (let num of nums) {
//     if (num < 4) {
//         result.push(num + 10)
//     }

//     else {
//         result.push(num - 1)
//     }
// }

// console.log(result);



// 19. Дан массив const names = ['Иван', 'Мария', 'Пётр', 'Елена', 'Ян']. 
// Собери в новый массив const shortNames = [] только имена короче 5 символов. Выведи shortNames.

// + Решение +
// const names = ['Иван', 'Мария', 'Пётр', 'Елена', 'Ян'];
// const shortNames = [];

// for (let name of names) {
//     if (name.length<5) {
//         shortNames.push(name)
//     }
// }

// console.log(shortNames);




// 20. Дан массив const symbols = ['*', '#', '@']. 
// С помощью for...of и push собери новый массив, где каждый символ повторён трижды: ['*', '*', '*', '#', '#', '#', '@', '@', '@'].


// + Решение +
// const symbols = ['*', '#', '@'];
// const arr = [];
// for (let symbol of symbols) {
//     arr.push(symbol, symbol, symbol)
// }

// console.log(arr);                               // Почему консоль выводит итоговый массив в 3 строки? Это я где то перенос строки написал?




// Объединение и склейка через concat и join

// 21. Даны массивы const part1 = [1, 2, 3] и const part2 = [4, 5, 6]. 
// Объедини их в один массив const all = ... через concat и выведи в консоль.

// + Решение +
// const part1 = [1, 2, 3];
// const part2 = [4, 5, 6];
// const all = part1.concat(part2)

// console.log(all);



// 22. Дан массив const path = ['Users', 'Admin', 'Documents', 'file.txt']. 
// Склей элементы в строку пути через join('/'). Ожидается: "Users/Admin/Documents/file.txt".

// + Решение +
// const path = ['Users', 'Admin', 'Documents', 'file.txt'];
// console.log(path.join("/"));
 


// 23. Дан массив const letters = ['П', 'р', 'и', 'в', 'е', 'т']. 
// Склей буквы в одно слово без пробелов с помощью join(''). Ожидается: "Привет".

// + Решение +
// const letters = ['П', 'р', 'и', 'в', 'е', 'т'];

// console.log(letters.join(""));



// 24. Даны три массива: ['понедельник', 'вторник'], ['среда'], ['четверг', 'пятница']. 
// Собери их через concat и склей в строку через join(', ').

// + Решение + 
// const arr1 = ['понедельник', 'вторник'];
// const arr2 = ['среда'];
// const arr3 = ['четверг', 'пятница'];
// const all = arr1.concat(arr2, arr3)
// console.log(all.join(", "))




// 25. Дан массив const time = ['14', '30', '05']. 
// Собери из него время в формате "14:30:05" с помощью join.

// + Решение +
// const time = ['14', '30', '05'];
// console.log(time.join(":"));




// 26. Даны массивы const front = ['React', 'Vue'] и const back = ['Node', 'Express']. 
// Собери их в один массив через concat, а затем добавь в конец нового массива строку 'PostgreSQL' через push. Выведи результат.

// + Решение +
// const front = ['React', 'Vue'];
// const back = ['Node', 'Express'];
// const all = back.concat(back)

// all.push("PostgreSQL")
// console.log(all);




// 27. Дан массив const items = ['Хлеб', 'Молоко', 'Сыр']. 
// Склей элементы через join('\n'), чтобы каждый продукт вывелся с новой строки.

// + Решение +
// const items = ['Хлеб', 'Молоко', 'Сыр'];
// console.log(items.join("\n"));



// 28. Даны массивы ['https:/'], ['example.com', 'blog', 'post-1']. 
// Объедини их через concat и склей через join('/'), чтобы получилась ссылка "https://example.com".

// + Решение +
// const arr1 = ['https:/'];
// const arr2 = ['example.com', 'blog', 'post-1'];
// const all = arr1.concat(arr2)
// console.log(all.join("/"));




// 29. Дан массив const words = ['Я', 'учу', 'JavaScript']. 
// Склей слова через join('_') и выведи результат в консоль. Ожидается: "Я_учу_JavaScript".

// + Решение +
// const words = ['Я', 'учу', 'JavaScript'];

// console.log(words.join("_"));



// 30. Даны массивы const a = [1, 2] и const b = [3, 4]. 
// Объедини их через concat, а затем пройдись по полученному массиву циклом for...of и выведи каждый элемент, умноженный на 10.

// + Решение +
// const a = [1, 2];
// const b = [3, 4];

// const nums = a.concat(b)

// for (let num of nums) {
//     const all = num * 10;
//     console.log(all);
    
// }


// Задание от Тани на if else

// 1. Больше или меньше. Объяви переменную let n = 7. Если n > 10 — выведи в консоль "большое", иначе — "маленькое".

// + Решение +
// let n = 7;
// let enterNumber = prompt("Введите число");

// if (Number(enterNumber) > n) {
//     console.log("большое")
    
// }

// else if (Number(enterNumber) === n) {
//     console.log("равно");
    
// }

// else {
//     console.log("маленькое")
    
// }                                                // Подсмотрел с else if 

// 2. Чётное или нечётное. Объяви число. 
// С помощью оператора % проверь, делится ли оно на 2. Выведи "чётное" или "нечётное".

// + Решение +
// let enterNumber = prompt("Введите число");
// if (enterNumber % 2 === 0) {
//     console.log("четное")
    
// }

// else {
//     console.log("нечетное")
    
// }

// 3. Проверка возраста. Спроси у пользователя возраст через prompt("Сколько вам лет?"). 
// Если ему 18 или больше — alert("Доступ разрешён"), иначе — alert("Доступ запрещён"). 

// + Решение +
// let enterNumber = prompt("Сколько вам лет");

// if (Number(enterNumber) >= 18) {
//     alert("Доступ разрешен")
// }

// else {
//     alert("Доступ запрещен")
// }

// 4. Пароль. Сохрани правильный пароль в переменной ("qwerty123"). Спроси пароль через prompt. 
// Если совпал — alert("Верно!"), иначе — alert("Неверный пароль").

// + Решение +
// const password = "qwerty123"
// let enterPassword = prompt("Введите пароль");

// if (enterPassword === password) {
//     alert("Верно!")
// }

// else {
//     alert("Неверный пароль")
// }

// 5. Знак числа. Спроси число через prompt. Выведи через alert: "положительное", "отрицательное" или "ноль".

// + Решение + 
// let enterNumber = prompt("Введите число");
// if (Number(enterNumber) > 0) {
//     alert("пололжительное")
// }

// else if (Number(enterNumber) < 0) {
//     alert("отрицательный")
// }

// else {alert("ноль")
// }

// 6. Оценка по баллам. Спроси балл (0–100) через prompt. Правила: 90+ → "Отлично", 75+ → "Хорошо", 60+ → "Удовлетворительно", иначе → "Не сдано". 
// Покажи результат через alert.


// - Не сработало - 
// let enterCount = prompt("введите количество баллов");

// if (Number(enterCount) >= 90) {
//     alert("отлично")
// }

// else if ( 75 <= (Number(enterCount)) < 90) {
//     alert("хорошо")
// }

// else if ( 60 <= (Number(enterCount)) < 75) {
//     alert("удовлетворительно")
// }

// else {
//     alert("не сдано")
// }



// + Решение +                                          //Тут подсмотрел про && 
// let enterCount = prompt("введите количество баллов");

// if (Number(enterCount) >= 90 
// && Number(enterCount) <= 100) {
//     alert("отлично")
// }

// else if (Number(enterCount) >= 75 
// && Number(enterCount) < 90) {
//     alert("хорошо")
// }

// else if (Number(enterCount) >= 60 
// && Number(enterCount) < 75) {
//     alert("удовлетворительно")
// }

// else if (Number(enterCount) < 60) {
//     alert("не сдано")
// }

// else {
//     alert("неверное количество баллов")
// }




// 7. Логин и пароль. Спроси логин и пароль двумя prompt. Если логин "admin" и пароль "1234" → alert("Привет, админ!"). 
// Если логин верный, а пароль нет → alert("Неверный пароль"). Если логин неизвестен → alert("Нет такого пользователя").


// + Решение +                                              // местами перепутал ! севчала написал ==!
// const login = "admin";
// const password = "1234"

// let enterLogin = prompt("введите логин");
// let enterPassword = prompt("введите пароль");

// if (enterLogin === login
// && enterPassword === password) {
//     alert("привет, админ!")
// }

// else if (enterLogin === login
// && enterPassword !== password) {
//     alert("неверный пароль")
// }

// else if (enterLogin !== login
// && enterPassword === password) {
//     alert("нет такого пользователя")
// }
