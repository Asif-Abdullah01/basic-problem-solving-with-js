// loop through the object properties

let monitor = {
    color: "red",
    brand: "Dell",
    display: "LED",
    size: "27 inches"

}

// we use for in loop to iterate through the properties of the object

function displayProperties(obj) {
    for(let key in obj) {
        console.log(key + ': ' + obj[key]);
    }
}

displayProperties(monitor);


//using keys nmethod to get the properties of the object

function displayPropertiesUsingKeys(obj) {
    const keys = Object.keys(obj);
    for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        console.log(key + ': ' + obj[key]);
    }
}

displayPropertiesUsingKeys(monitor);


//using for of loop to iterate through the properties of the object

function displayPropertiesUsingForOf(obj) {
    const keys = Object.keys(obj);
    for (let key of keys) {
        console.log(key + ': ' + obj[key]);
    }
}

displayPropertiesUsingForOf(monitor);