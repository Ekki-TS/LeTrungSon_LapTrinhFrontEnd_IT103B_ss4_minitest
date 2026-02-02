let tong = 0;
let n = Number(prompt(`Nhập một số nguyên dương lớn hơn 1: `))

for (let i = 1; i <= n; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
        tong += i; 
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }
}

console.log("Tổng các số chia hết cho 3 nhưng không chia hết cho 5 là: ", tong);
