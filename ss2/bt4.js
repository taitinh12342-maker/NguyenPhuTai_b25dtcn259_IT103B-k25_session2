let nameBook = prompt("Nhập tên sách:")
console.log("Tên sách là: ",nameBook.toUpperCase());
let namePerson = prompt("Nhập tên người mượn: ")
console.log("Tên người mượn là: ",namePerson.toUpperCase());
let favorite = Number(prompt("Nhập mức độ yêu thích: "))
console.log("Mức độ yêu thích là: ",favorite);
if(favorite == 5 || favorite == 4){
    console.log("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!");
}else if(favorite == 3){
    console.log("Sách này khá ổn, có thể mượn");
}else if(favorite == 2 || favorite == 1){
    console.log("Sách này bạn có thể cân nhắc mượn lại sau");
}else{
    console.log("Số không nằm từ 1 đến 5 -> Không hợp lệ!");
}