// array, object

const arr : string[] = ['rakib', 'shakib', 'abdullah']

arr.push(true)

let mixedArr: (string | number)[] = ['egges', 12 , 'milk', 2, 'sugar',3]

mixedArr.push()


//tuple

let nameAndRole: [string, number] = ['rakib', 32]

// reference type : object

const user: {
    organization: string;
    firstName: string;
    middleName?: string; //optional type
    lastName: string;
    isMarried: boolean
} ={
    firstName: "Rakib",
    lastName: "Hossain",
    isMarried: false,
    organization: 'programming hero'
}

user.organization = 'Next Level'

console.log(user)