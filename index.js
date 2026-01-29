// 1
const fruits = ["ვაშლი", "ბანანი", "ალუბალი", "ატამი", "საზამთრო"];

[firstFruit, secondFruit, , ...otherFruits] = fruits;
console.log(firstFruit);
console.log(secondFruit);
console.log(...otherFruits);


// 2

const user = {
    id: 5,
    username: "gio_dev",
    personalInfo: {
        firstName: "გიორგი",
        lastName: "ბერიძე",
        city: "თბილისი"
    }
};

const {id, username: loginName, personalInfo: {firstName, city}} = user;
console.log(id);
console.log(loginName);
console.log(firstName);
console.log(city);

//3

const laptopModel = { brand: "Lenovo", model: "ThinkPad", year: 2022 }
const laptopUpgrade = { ram: "32GB", year: 2024 }

const finalLaptop = {...laptopModel, ...laptopUpgrade, price: 1500};
console.log(finalLaptop);


//4

const nums = [45, 89, 23, 7, 99, 12];
const maxNumber = Math.max(...nums);
console.log(maxNumber);

//5

function listStudents(className, ...students) {
    return `კლასში ${className} არიან სტუდენტები: ${students.join(", ")}`;
}

console.log(listStudents('12ე','სალომე','ლიზი','ტასო','საბა'));