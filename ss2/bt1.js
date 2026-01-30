let nameBook = prompt("Nhập tên sách: ")
console.log("Tên sách là: ",nameBook);
let authorBook = prompt("Nhập tên tác giả: ")
console.log("Tên tác giả là: ",authorBook);
let publish = Number(prompt("Nhập năm xuất bản: "))
let year = new Date(). getFullYear()
let bookAge = year - publish
if(bookAge == 0){
    console.log("Đây là sách mới");
}else if(bookAge > 0 && bookAge <= 5){
    console.log("Sách khá mới");
}else{
    console.log("Sách đã cũ");
}