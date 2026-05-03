type User={
    name:{
        firstName: string,
        lastName: string
    };
    gender: "male"|"female"
}




const user1:User = {
    name: {
        firstName: "Rakib",
        lastName: "Hossain"
    }
    ,
    gender:"male"
}


type addFucn = (num1: number, num2: number)=> number

const add : addFucn =(num1,num2) => num1 + num2