
// 1 - masala
// const getObj = {name:"Ali", age: 25};
// function getUserInfo(name="Akbar", age=30) {
//     console.log(`Foydalanuvchi ismi: ${name}, yoshi: ${age}`);
// };
// getUserInfo(getObj.name, getObj.age);
// Bu funksiyada Objectdan name va ageni oladi agar topilmasa default paramdan foydalanadi va consolga chiqaradi !




// 2 - masala
// const productObj = {name:"Telefon", price:1000};
// function addTax(value=1120){
//     productObj.priceWithTax=value;
//     console.log(productObj);
// };
// addTax(1122);



// 3 - masala
// const objCarInfo = {model:"Cobalt", year: 2022, color: "oq"};
// function carInfo(model=objCarInfo.model || "Malibu", year=objCarInfo.year||2024, color=objCarInfo.color||"qora"){
//     console.log(`Bu ${color} rangli ${model}, ${year}-yil.`);
// };
//  carInfo();



// 4 - masala
// const userInfo = {name:"Ali", email:"ali@gmail.com"};
// function hasEmail(email){
//     if(email===userInfo.email){
//         console.log(false);
//     } else {
//         console.log(true);
//     }
// };
// hasEmail();



// 5-masalla

// ??????????????????


// 6-masalla

// ????????????????


//7-masalla


// ??????????????????


// 8 - masala
// const objSide = {side:4};
// function calculateVolume(side=objSide.side){
//     let volumeResult = side**3;
//     objSide.volume = volumeResult;
//     console.log(objSide);
// };
// calculateVolume(8);




// 9-masalla

// ???????????????????


// 10 - masala 
// const objInfo = {name:"Shahlo", age:20} 
// function calculateBirthYear(age=objInfo.age){
//     let birthYear = 2025-age;
//     objInfo.birthYear = birthYear;
//     console.log(objInfo);
// };
// calculateBirthYear();


// 11-masalla
// const userInfo = {name:"Muxriddin", age:18};
// Object.freeze(userInfo);
// function frozenChecker(user=userInfo){
//     user.age=22;
//     if(Object.isFrozen(user)) console.log("Object is frozen.")
//     else console.log(user);
// };
// frozenChecker();


// 12 - masala
// const car = Object.freeze({model:"Malibu"});
// function checkFrozenStatus(carObj=car) {
//     if(Object.isFrozen(carObj))console.log("Frozen: True")
//     else console.log("Frozen: False");
// };
// checkFrozenStatus();


// 13 - masala
// const objPerson = {name:"Ali"};
// function addPropertys(){
//     objPerson.age=22; objPerson.name="Vali";
//     if(Object.isSealed(objPerson)) console.log("Cannot add new property");
//     else console.log(objPerson); console.log(objPerson);
// }; 
// addPropertys();


// 14 - masala 
// const phone = {brand:"iPhone"};
// function sealed(){
//     if(Object.isSealed(phone)) console.log("Selaed");
//     else console.log("Not-Sealed"); 
// };
// sealed();


// 15 - masala 
// const book = {title:"JS Fundamentals", author:"Mirzo"};
// function checkProperty(obj=book, key="title"){
//     if(obj[key]) console.log(true);
//     else console.log(false);
// };
// checkProperty(book,"author");