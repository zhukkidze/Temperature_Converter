// Kelvin temperature scale base unit for temperature 0(C) = 273(K) = 32(F)

const kelvin = 100;

console.log('Kelvin temperature is ' + kelvin + ' degrees.');

// Celsius temperature scale Kelvin subtruct 273 equals to Celsius temperature.

const celsius = (kelvin) - 273;

console.log("In Celsius it's " + celsius + ' degrees');

// Fahrenheit temperature scale, 32 degrees of F equals to 0 Celsius. formula is Fahrenheit = Celsius * (9/5) + 32

let fahrenheit = celsius * (9/5) + 32;

//Math.floor is round up function that rounds downwards.

fahrenheit = Math.floor(fahrenheit);

/* String interpolation is the process of inserting variable values or expression results into a string using placeholders.



The temperature is <TEMPERATURE> degrees Fahrenheit.

*/

console.log(`And the temperature is ${fahrenheit} degrees Fahrenheit.`);



let newton;

newton = celsius * (33/100);

newton = Math.floor(newton);

console.log(`The temperature is ${newton} degrees Newton.`);