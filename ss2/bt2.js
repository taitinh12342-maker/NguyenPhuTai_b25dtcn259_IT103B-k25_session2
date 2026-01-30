let bookLibrary = Number(prompt("Nhập số lượng sách trong thư viện: "))
console.log("Số sách trong thư viện là: ",bookLibrary);
if(bookLibrary < 10){
    console.log("Thư viện có ít sách");
}else if(bookLibrary > 10 && bookLibrary <= 20){
    console.log("Thư viện có số lượng sách vừa đủ");
}else{
    console.log("Thư viện có nhiều sách");
}