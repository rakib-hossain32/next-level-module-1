//spread operator

const friends = ['rakib', 'alamin', 'rifat']

const schoolFriends = ['nazrul', 'romjan']

const collogeFriends = ['noman', 'asif']

friends.push(...schoolFriends)
friends.push(...collogeFriends)


console.log(friends)

//rest operator

const invaite = (...friends: string[])=>{
   friends.forEach((friend:string)=>console.log(`send invaitation to ${friend}`))
}

invaite('rakib', 'rifat','alamin','hemayet', 'dkf')
// console.log(invaite)