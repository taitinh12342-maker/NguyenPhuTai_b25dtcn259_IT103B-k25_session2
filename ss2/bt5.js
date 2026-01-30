let bookName = prompt("Nhập tên sách: ")
console.log("Tên sách bạn chọn là: ",bookName.toUpperCase);
let statusBook = prompt("Nhập trạng thái sách: ");
let publish = Number(prompt("Nhập năm xuất bản: "))
let year = new Date(). getFullYear()
let bookAge = year - publish
if(statusBook == "có sẵn" && bookAge == 5){
    console.log("Sách này mới và có sẵn để mượn");
}else if(statusBook == "đã mượn" && bookAge == 10){
    console.log("Sách này đã mượn nhưng khá mới, có thể mượn lại sau");
}else if(statusBook == "đã mượn" && bookAge > 10){
    console.log("Sách này đã mượn và khá cũ");
}else if(statusBook == "có sẵn" && (bookAge > 5 && bookAge < 10)){
    console.log("Sách này có sẵn nhưng đã lâu năm");
}