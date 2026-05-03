// ? : ternary opearator : decision making

// ?? : nullish coalescing operator

// ?. optional chaining

// const userAge = 21

const biyerJonnoEligible =(age: number) => { 
   
    //if else condition
//     if (age >= 21) {
// console.log('You are Eligible')

//  }
//  else{
//     console.log('You are not Eligible !')
//  }

// ternary operator

const result = age >=21 ? "You are Eligible" : "You are not Eligible !"
console.log(result)
    
}

biyerJonnoEligible(22)


// nullish
const theme = 'undefined'

const selectedTheme = theme ?? 'Light Theme'

console.log(selectedTheme)

const isAuthenticated = ''

 const resultWithTernary = isAuthenticated ? isAuthenticated : "You are guest !"

const resultWithNullish = isAuthenticated ?? "You are guest !"

console.log({resultWithNullish, resultWithTernary})


//optional chaining

const user: {
    address: {
        city: string;
        town: string;
        post?: number
    }
} = {
    address: {
        city: 'Dhaka',
        town: "Mohakhali"
    }
}

const postalCode = user?.address?.post
console.log(postalCode)