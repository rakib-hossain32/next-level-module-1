// function
//arow function, normal function

function addNormal(num1: number, num2: number): number {
    return num1 + num2
}

addNormal(3, 3)

const addArrow = (num1: number, num2: number): number => num1 + num2

addArrow(2, 4)


const poorUser = {
    name: "rakib hossain",
    balance: 0,
    addBalance(value: number) {
        const totalBalance = this.balance + value
        return totalBalance
    }
}

poorUser.addBalance(4)


const arr: number[] = [3, 9, 2, 6]

const sqrArr = arr.map((elem: number): number => elem * elem)