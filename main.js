let num = +prompt("Введите свой возраст")

if(num <= 18){
    console.log("Вы еще молоды,Вам нужно учиться");
}else if(18 < num && num <= 50) {
    console.log("Вам нужно работать");
}else if(50 < num && num <= 59){
    console.log('Вам скоро на пенсию'); 
}else if(59 < num && num <= 100){
    console.log('Вы пенсионер');
}else if(num > 100){
    console.log('Что то пошло не так');
}


 