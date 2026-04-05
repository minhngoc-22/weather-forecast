let highTemperatures = [55, 57, 53, 47, 56, 50];
let lowTemperatures = [33, 30, 29, 35, 31, 32]; 

// 1. Print the highest temperature to the console.
let max = highTemperatures[0]
for (let temp of highTemperatures) {
    if (temp > max) {
        max = temp;
    }
}
console.log(max);

// 2. Print the lowest temperature to the console.
let min = lowTemperatures[0]
for (let temp of lowTemperatures) {
    if (temp < min) {
        min = temp;
    }
}
console.log(min);

// 3. What is the average high temperature from the data set?
let sumHigh = 0
for (let temp of highTemperatures) {
    sumHigh += temp;
}
console.log(sumHigh/highTemperatures.length);

// 4. What is the average low temperature from the data set?
let sumLow = 0
for (let temp of lowTemperatures) {
    sumLow += temp;
}
console.log(sumLow/lowTemperatures.length);

// 5. What is the median high temperature from the data set?
let medianHigh = 0;
let n = highTemperatures.length;

for (let i = 0; i < highTemperatures.length - 1; i++) {
    for (let j = 0; j < highTemperatures.length - i - 1; j++) {
        if (highTemperatures[j] > highTemperatures[j+1]) {
            let temp = highTemperatures[j];
            highTemperatures[j] = highTemperatures[j+1];
            highTemperatures[j+1] = temp;
        }
    }
}

if (n % 2 === 0) {
    medianHigh = (highTemperatures[n/2] + highTemperatures[n/2 - 1]) / 2;
} else {
    medianHigh = highTemperatures[(n+1)/2];
}

console.log(medianHigh);

// 6. What is the median low temperature from the data set?
let medianLow = 0;
let m = lowTemperatures.length;

for (let i = 0; i < lowTemperatures.length - 1; i++) {
    for (let j = 0; j < lowTemperatures.length - i - 1; j++) {
        if (lowTemperatures[j] > lowTemperatures[j+1]) {
            let temp = lowTemperatures[j];
            lowTemperatures[j] = lowTemperatures[j+1];
            lowTemperatures[j+1] = temp;
        }
    }
}

if (m % 2 === 0) {
    medianLow = (lowTemperatures[m/2] + lowTemperatures[m/2 - 1]) / 2;
} else {
    medianLow = lowTemperatures[(m+1)/2];
}

console.log(medianLow);