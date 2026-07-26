const student = {
    name: "John Doe",
    age: 20,
    university: "XYZ University",
    degree: "Computer Science",

}


function objOperation(obj) {
    const Keys = Object.keys(student);
    // console.log(Keys); // Output: ["name", "age", "university", "degree"]
    for(let key of Keys){
        console.log(key); // Output: name, age, university, degree
    }

   for(let value in obj){
        console.log(obj[value]); // Output: John Doe, 20, XYZ University, Computer Science
    }

    // const entries = Object.entries(student);
    // console.log(entries); // Output: [["name", "John Doe"], ["age", 20], ["university", "XYZ University"], ["degree", "Computer Science"]]

    for(let key in obj){
        console.log(`${key}: ${obj[key]}`); // Output: name: John Doe, age: 20, university: XYZ University, degree: Computer Science
    }

    //total number of properties in the object
    const totalProperties = Object.keys(student).length;
    console.log(totalProperties); // Output: 4


    let hasEmailProperty = student.hasOwnProperty('email');
    let hasAgeProperty = student.hasOwnProperty('age');
    console.log("Has email property:", hasEmailProperty); // Output: false
    console.log("Has age property:", hasAgeProperty); // Output: true

}

objOperation(student);