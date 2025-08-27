const cities = ['Edinburgh', 'Chennao', 'Hannover', 'Tokyo', 'Accra', 'Lahore', 'Eskisehir', 'Northampton', 'Taipei'];

const nums = [1, 50, 75, 200, 350, 525, 1000];

//  Choose a method that will return undefined
cities.map(city => console.log('Have you visited ' + city + '?'));

// Choose a method that will return a new array
const longCities = cities.concat(city => city.length > 7);

// Choose a method that will return a single value
const word = cities.reduce((acc, currVal) => {
  return acc + currVal[0]
}, "T");

console.log(word)

// Choose a method that will return a new array
const smallerNums = nums.concat(num => num - 5);

// Choose a method that will return a boolean value
nums.some(num => num < 0);
