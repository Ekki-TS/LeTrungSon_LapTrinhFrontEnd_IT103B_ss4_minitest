let n = Number(prompt(`Nhập một số nguyên: `));

if (n % 2 === 0) {
    console.log(n + " là số chẵn");
} else {
    console.log(n + " là số lẻ");
}

if (n > 0) {
    console.log(n + " là số dương");
} else if (n < 0) {
    console.log(n + " là số âm");
} else {
    console.log(n + " bằng 0");
}

if (n > 0) {
    for (let i = 1; i <= n; i++) {
        console.log(i);
    }
} else {
    console.log(`Giá trị ${n} không hợp để tạo dãy số.`)
}
