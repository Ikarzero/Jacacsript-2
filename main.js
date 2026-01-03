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



let time = +prompt('Введите время')


switch(time){
    case 0: 
    case 1: 
    case 2: 
    case 3:
    case 4: 
    case 5: 
    case 6: alert(time + " часa ночи");break;

    case 7: 
    case 8: 
    case 9: 
    case 10: 
    case 11: alert(time + ' часов утра');break;

    case 12: alert(time + ' часов дня');break;
    case 13: alert((time - 12) + ' час дня');break;
    case 15: 
    case 16: alert((time - 12) + ' часа дня');break;
    case 17: alert((time - 12) + ' часов дня');break;

    case 18:
    case 19:
    case 20:
    case 21:
    case 22:
    case 23: alert((time - 12) + " часа ночи");break;

    default: alert('Такого часа дня нету')
    
}

let one = +prompt('Введите первое число')
let two = +prompt('Введите второе число')
let three = +prompt('Введите третее число')

if(one < two && two < three || three < two && two < one ){
    alert('Среднее число ' + two);
}else if(two < one && one < three || three < one && one < two){
    alert('Среднее число ' + one);
}else if (three > two && three < one || three > one && three < two){
    alert('Среднее число' + three);

}





 