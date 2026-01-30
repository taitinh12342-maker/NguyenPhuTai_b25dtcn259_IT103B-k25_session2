let bookName = prompt("Nhập tên sách: ")
console.log("Tên sách bạn chọn là: ",bookName);
let type = prompt("Nhập thể loại sách: ")
console.log("Thể loại sách là: ",type);
let statusBook = prompt("Nhập tình trạng sách: ")
switch (type) {
    case "Khoa học":
        if(statusBook == "có sẵn"){
            console.log("Sách này có sẵn trong thư viện");
        }else if(statusBook == "đã mượn"){
            console.log("Sách đã được mượn");
        }
        break;
    case "Lịch sử":
        if(statusBook == "có sẵn"){
            console.log("Sách này có sẵn trong thư viện");
        }else if(statusBook == "đã mượn"){
            console.log("Sách đã được mượn");
        }
        break;
    case "Văn học":
        console.log("Sách này có thể đọc giải trí");
        break;
    case "Truyện":
        console.log("Sách này có thể đọc giải trí");
        break;
    default:
        console.log("Thể loại sách không có trong thư viện!");
        break;
}