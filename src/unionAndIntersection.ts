// union |

type UserRole = "admin" | "user" 


const getDashboard = (role: UserRole) => { 
    if (role === 'admin') {
        return "Admin Dashboard"
    }
    if (role === 'user') {
        return "User Dashboard"
    }
    else {
        return "Guest Dashboard"
    }
 }

 getDashboard('guest')

 // intersection (&)

 type Employee ={
    id: string;
    name: string;

    phoneNo: string
 }


 type Manager ={
    designation: string;
    teamSize: number;
 }

 type EmployeeManager = Employee & Manager

 const chowdhuryShaheb : EmployeeManager = {
    name: "Chowdhury Shaheb",
    id: '12334',
    phoneNo: '23',
    designation: 'manager',
    teamSize: 3
 }