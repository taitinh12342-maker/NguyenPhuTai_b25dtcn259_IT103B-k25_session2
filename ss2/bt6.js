let nameBook = prompt("Nhập tên sách:")
console.log("Tên sách là: ",nameBook.toUpperCase());
let namePerson = prompt("Nhập tên người mượn: ")
console.log("Tên người mượn là: ",namePerson.toUpperCase());
let statusBook = prompt("Nhập tình trạng sách: ")
let dayBook = Number(prompt("Số ngày mượn: "))
console.log("Số ngày mượn là: ",dayBook);
let bookLibrary = prompt("Bạn có thẻ thư viện chưa: ")
if(statusBook == "có sẵn" && bookLibrary == "đã có"){
    console.log("Chúc mừng, bạn có thể mượn sách này");
}else if(statusBook == "đã mượn" && dayBook < 30){
    if(bookLibrary == "đã có"){
        console.log("Sách đang được mượn, vui lòng đợi đến khi trả lại");
    }else if(bookLibrary == "Không có"){
        console.log("Bạn không thể mượn sách nếu không có thẻ thư viện");
    }
}else if(statusBook == "không có sẵn"){
    console.log("Sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau");
}else if(statusBook != "đã mượn" && statusBook != "có sẵn" && statusBook != "không có sẵn"){
    console.log("Thông tin không hợp lệ, vui lòng nhập lại");
}