// SỰ khác nhau giữa 2 toán tử so sánh: == và ===
// Toán tử == sẽ so sánh tương đối: chỉ so sánh giá trị ,không quan tâm đến kiểu dữ liệu
// Toán tử === so sánh tuyệt đối : so sánh cả giá trị và kiểu dữ liệu của một biến (nên dùng)
const vriable_1=10;
const vriable_2="10";

console.log("Sự khác nhau khi dùng ==; ",vriable_1==vriable_2);
console.log("Sự khác nhau khi dùng ===; ",vriable_1===vriable_2);

// sự khác nhau giữa toán tử so sánh :  != và !==
console.log("sự khác nhau với toán tử != ", vriable_1 != vriable_2);
// logic kiểm tra với !=
// 1. So sánh giá trị của 2 biến (Không quan tâm kiểu dữ liệu)==> lúc này kết quả true
// 2. Phủ định lại kết quả trên !true=false

console.log("sự khác nhau với toán tử !== ", vriable_1 !== vriable_2);
// Logic kiểm với với !==
// 1.So sánh giá trị và kiểu dữ liệu của 2 biến => Lúc này kết quả là false
// 2.Phủ định lại kết quả trên !false=>true


// Toán tử logic (&& - AND và || - OR )

// 1. Toán tử AND : Logic xử lý : Duyệt từ bên trái qua phải,nếu khối bên trái đúng thì tiếp tục duyệt 
// Duyệt đến lúc nào kết thức thì trả về khối cuối cùng
 const statement_1=(5>2) && 10>5 && 10;
 console.log("result ",statement_1);

 //2.toán tử OR : Logic xử lý :duyệt từ trái qua phải;nếu chỉ cần 1 điều kiện đúng thì sex lấy chính khối đó
 const statement_2=null|| 4|| 5>2;
 console.log("result_2:",statement_2);

 // câu điều kiện rẽ nhánh 
 //1. nếu chỉ có 1 điều kiện
 const myAge=18;
 if(myAge>=18){
    console.log("đủ tuổi lái xe!")
 }

 //3.nếu có 2 điều kiện trở lên
 //if(){
 //}else if{
 //}else
    //4. sử dụng switch-case
 //bài toán :nhapaj vào số để in thứ trong tuần
 const day=3;
 switch(day){
    case 1: console.log("thứ 2");
    break;
    case 2: console.log("thứ 3");
     break;
    case 3: console.log("thứ 4");
     break;
    case 4: console.log("thứ 5");
     break;
    case 5: console.log("thứ 6");
     break;
    case 6: console.log("thứ 7");
     break;
    case 7: console.log("thứ chủ nhật");
     break;
     default: console.log("giá trị ko hợp lệ");
     break;
 }
 //in ra tên quyền: cho các quyền sau :admin(quản trị viên),user(người dùng)
 //customer(khách hàng),employee(nhân viên)
 const role="admin";
 switch(role){
    case `admin`:
        console.log("quản trị viên");
        break;
   case `user`:
        console.log("người dùng");
        break;
  case `customer`:
        console.log("khách hàng");
        break;
     case `employee`:
        console.log("nhân viên");
        break;
        default:
            console.log("không hợp lệ");
            break;
 }
