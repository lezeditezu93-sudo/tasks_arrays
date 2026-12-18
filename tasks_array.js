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
const result = [];
const numbers = [1, 2, 3, 4, 5, 6, 7, 8];

for (number of numbers) {
    if (number % 2 === 0) {
        result.push(number);
    }
    else {result.push(number * 100);
    }                                       // Почему если консоль написать тут, массив множится?
}

console.log(result);                        // Почему массив пишется в 2 строки?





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




