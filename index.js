// const date = new Date().toDateString()
// const date2 = new Date().toISOString()
// const date3 = new Date().toUTCString()

// console.log(date, "<--------This is a date\-string\n");
// console.log(date2, "<-------This is ISOS\-String\n");
// console.log(date3, "<-------This is a UTC\-String\n");

// const phoneNumber = 2349163426659
const maskNumber = (phoneNumber) => {
    return phoneNumber.slice(0, 3) + "*".repeat(phoneNumber.length - 5) + phoneNumber.slice(-2)
}

console.log(maskNumber("08037026531"));

