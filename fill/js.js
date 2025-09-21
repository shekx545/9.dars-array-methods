// filter, map, fprEach, reduce, find, some, every, some, join, reduce

// 1.filter

const colors1 = ["black", "white", "red", "green", "blue", "black"];
const result = colors1.filter(function(item, index, array) {
    return item === "black";
});

console.log(result);

const students = [
    {id: 1, firstName: "Elnurbek", lastName: "Yakubov",age: 15},
    {id: 2, firstName: "Alisher", lastName: "Abdurashidov", age: 14,},
    {id: 3, firstName: "Muhammdvaliy", lastName: "Yusufjanov", age:14, },
    {id: 4, firstName: "Abdulaxad", lastName: "Mirusmanov", age: 19,},
    {id: 5, firstName: "MuhammadZubayr", lastName: "Qaharov",age: 15},
    {id: 6, firstName: "Najmiddin", lastName: "G'ulomov", age: 14,},
    {id: 7, firstName: "Shohabbos", lastName: "Shahobiddinov", age:14, },
    {id: 8, firstName: "Qobiljon", lastName: "Turg'unbayev", age: 19,},
];

const teen = students.filter(function(item) {
    if (item.age >= 15) {
        return item.firstName;
    }
});
for (let i of students) {
    if (i.age >= 15) {
        console.log(i.firstName);
    }
}
// 2.map

const colors2 = ["black", "white", "red", "green"];

const result2 = colors2.map(function(item, index, array) {
    if (index % 2 === 0) {
        return item;
    }
});
console.log(result2);



let newArr = [];
colors2.forEach(function(item, index, array) {
    if (index % 2 === 0) {
        newArr.push(item);
    }
});
console.log(newArr);