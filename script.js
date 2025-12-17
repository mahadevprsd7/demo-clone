function changebg() {
    let r = Math.trunc(Math.random() * 255);
    let g = Math.trunc(Math.random() * 255);
    let b = Math.trunc(Math.random() * 255);

    let body_bg = document.querySelector('body');
    body_bg.style.cssText = `background-color: rgb(${r}, ${g}, ${b})`

    let h2_bg = document.querySelector('h2');
    h2_bg.innerHTML = `RGB(${r}, ${g}, ${b})`
}

let mode = document.querySelector('#mode');
let body = document.querySelector('body');
let premode = 'light';

mode.addEventListener('click', () => {
    if (premode == 'light') {
        premode = 'dark';
        body.classList.add('dark');
        body.classList.remove('light');
    } else {
        premode = 'light';
        body.classList.add('light');
        body.classList.remove('dark');
    }
    console.log(premode);
});







// // // var name = 'Prasad';
// // let city = 'Bengaluru';
// // const number = 1;
// // let state = {state: 'Karnataka', capital: 'Bengaluru'};
// // console.log(name, city, number, state);

// // // Condition Statements
// // let age = 12;
// // if (age >= 18) {
// //     console.log('Adult!')
// // } else {
// //     console.log('Minor!')
// // }

// // Declarative Function
// // greet('Prasad');

// // function greet(name) {
// //     console.log('Hello, How are you??' + name);
// // }

// //Expression Function
// const add = function(a,b) {
//     return a+b;
// };

// console.log(add(5,7));

// //Arrow Function
// const greet = (name) => {
//     return 'Hello, How are you?? ' + name;
// };
// console.log(greet('Prasad'));

// //Callback Function
// // setTimeout(function() {
// //     alert('Bandiddiu tada aayta!!');
// // }, 5000);

// function dol_to_rup(dol) {
//     return (dol * 90);
// }

// console.log(dol_to_rup(50));

// // DOCUMENT OBJECT MODEL (DOM)
// // document
//         //object
// // Ways of fetching the objects or element
// // - getElementById
// // - getElementsByTagName
// // - getElementsByClassName
// // - querySelector
// // - querySelectorAll

// const p = document.getElementsByTagName('p');

// p.style.color = 'red';
// p.style.fontSize = '20px';
// p.style.background = 'yellow';