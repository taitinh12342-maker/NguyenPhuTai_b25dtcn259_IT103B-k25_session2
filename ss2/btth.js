// Sử dụng lệnh prompt() để nhập lần lượt các thông tin sau và lưu vào các biến:
// - Tên người dùng (Ví dụ: "Nguyen Van A")

// - Vai trò (Nhập một trong các từ: "admin", "student", "guest")

// - Số dư tài khoản thẻ (Ví dụ: "50000" hoặc để rỗng/0 nếu hết tiền)

// - Trạng thái thẻ thư viện (Nhập "true" nếu đang hoạt động, hoặc để rỗng/nhập khác để coi như bị khóa)

// - Số ngày quá hạn trả sách (Ví dụ: 0 là đúng hạn, 5 là quá hạn 5 ngày)
let nameUser =prompt("nhập tên người dùng");
let role =prompt("nhập vai trò(admin/student/guest)");
let balance=number(prompt("nhập số dư tài khoản thẻ"));
let Status= prompt("Nhập trạng thái thẻ thhuw viện");
let date=number(prompt("Số ngày quá hạn trả sách")) ;


// Kiểm tra quyền truy cập dựa vào biến Vai trò (cần chuẩn hóa về chữ thường trước khi check):
// - Nếu là "admin": In ra "Chào Admin, bạn có toàn quyền hệ thống".

// - Nếu là "student": In ra "Chào sinh viên, bạn có thể mượn sách".

// - Nếu là "guest": In ra "Chào khách, bạn chỉ có thể đọc tại chỗ".

// - Trường hợp khác (default): In ra "Lỗi: Vai trò không hợp lệ!".
switch(role){
    case `admin`:
        console.log("Chào Admin, bạn có toàn quyền hệ thống");
        break;
    case `student`:
        console.log("Chào sinh viên, bạn có thể mượn sách");

// Kiểm tra điều kiện mượn sách:
// Người dùng CHỈ ĐƯỢC PHÉP mượn sách khi thỏa mãn các điều kiện sau:

// - Tên người dùng không được để trống (Gợi ý: Kiểm tra Truthy/Falsy).

// - Vai trò phải là "student" HOẶC "admin".

// - Số dư tài khoản phải lớn hơn 0 VÀ Trạng thái thẻ phải là true (Hoạt động).

// Nếu đủ điều kiện: In ra "ĐƯỢC PHÉP MƯỢN SÁCH".

// Nếu không đủ điều kiện: In ra "YÊU CẦU BỊ TỪ CHỐI" và ghi rõ lý do (nếu có thể).
if (!nameUser) {
  console.log("YÊU CẦU BỊ TỪ CHỐI: Chưa nhập tên người dùng");
}
else if (role !== "student" && role !== "admin") {
  console.log("YÊU CẦU BỊ TỪ CHỐI: Vai trò không hợp lệ");
}
else if (balance <= 0) {
  console.log("YÊU CẦU BỊ TỪ CHỐI: Số dư không đủ");
}
else if (!Status) {
  console.log("YÊU CẦU BỊ TỪ CHỐI: Thẻ chưa hoạt động");
}
else {
  console.log("ĐƯỢC PHÉP MƯỢN SÁCH");


  
}


        break;
    case `guest`:
        console.log("Chào khách, bạn chỉ có thể đọc tại chỗ");
        break;
        default:
            console.log("Lỗi: Vai trò không hợp lệ!");
            break;
}

