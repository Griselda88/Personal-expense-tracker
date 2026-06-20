function getRandomID() {
    return Math.floor(Math.random() * 100);
}

function convertMoney(amount, type) {

    if (isNaN(amount) || amount < 0 || !Number.isInteger(amount)) {
        return "Invalid amount. Please enter the right amount";
    }

    if (type !== "cedisToPesewas" && type !== "pesewasToCedis")
        return "Invalid conversion. Specify the specific conversion."

    if (type === "cedisToPesewas") {
        return amount * 100;
    }

    else if (type === "pesewasToCedis") {
        return amount / 100;

    }
}

const expenses = [
    {
        id: getRandomID(),
        description: "Expense on food",
        amount: convertMoney(2000, "pesewasToCedis"),
        date: "8th June 2026",
        category: "Food"

    },

    {
        id: getRandomID(),
        description: "Expense on transportation",
        amount: convertMoney(3000, "pesewasToCedis"),
        date: "8th June 2026",
        category: "Transportation"

    },

    {
        id: getRandomID(),
        description: "Expense on utilities",
        amount: convertMoney(4000, "pesewasToCedis"),
        date: "8th June 2026",
        category: "Utilities"

    }
]

const json = JSON.stringify(expenses);
localStorage.setItem('Expense', JSON.stringify(expenses))


function addExpense(expense) {

    if (!expense || !expense.amount || !expense.description || !expense.date || !expense.category || !expense.id)
        return "Invalid Input. Please specify the right expense details."

    const existingExpenses = localStorage.getItem('Expense');

    const expenseArray = JSON.parse(existingExpenses);

    expenseArray.push(expense);
    localStorage.setItem('Expense', JSON.stringify(expenseArray))
}
console.log(addExpense("water"))

function getExpense(id) {

    if (!id) {
        return "Please specify the right id for the expense"
    }
    const expenses = localStorage.getItem('Expense');

    if (!expenses)
        return null;

    const newArray = JSON.parse(expenses)

    const expenseSearch = newArray.find(expense => expense.id === id);
    return expenseSearch;

}



function getExpenses(filter) {
    const expenses = JSON.parse(localStorage.getItem('Expense'));

    if (!filter) {
        return expenses
    }
    else if (typeof filter !== "object") {
        return []
    }


    if (filter.category) {
        // for category filters
        const validCategoryEq = Boolean(filter.category.eq);
        const validCategoryNotEq = Boolean(filter.category.notEq);

        if (validCategoryEq)
            return expenses.filter(expense => expense.category === filter.category.eq);

        if (validCategoryNotEq)
            return expenses.filter(expense => expense.category !== filter.category.notEq);
    }

    // for amount filters
    const validAmountEq = Boolean(filter.amount.eq);
    const validAmountLt = Boolean(filter.amount.lt);
    const validAmountGt = Boolean(filter.amount.gt);
    const validAmountLte = Boolean(filter.amount.lte);
    const validAmountGte = Boolean(filter.amount.gte);

    if (validAmountEq) return expenses.filter(expense => expense.amount === filter.amount.eq);

    if (validAmountLt) return expenses.filter(expense => expense.amount < filter.amount.lt);

    if (validAmountLte) return expenses.filter(expense => expense.amount <= filter.amount.lte);

    if (validAmountGt) return expenses.filter(expense => expense.amount > filter.amount.gt);

    if (validAmountGte) return expenses.filter(expense => expense.amount >= filter.amount.gte);

}

function getTotalExpenses() {
    const expenses = localStorage.getItem('Expense');
    const expenseArray = JSON.parse(expenses);

    const totalExpenses = expenseArray.reduce((total, { amount }) => total + amount, 0)
    return totalExpenses;

}
console.log(getTotalExpenses());

function getTotalExpensesByCategory(category) {
    const expenses = localStorage.getItem('Expense');
    const expenseArray = JSON.parse(expenses);

    if (typeof category !== "string") {
        return "Invalid";
    }

    const categoryExpense = expenseArray.filter(expense => expense.category === category);

    const totalExpenses = categoryExpense.reduce((total, { amount }) => total + amount, 0);
    return totalExpenses;
}
console.log(getTotalExpensesByCategory("Food"))

function getAverageExpense(category) {
    const expenses = localStorage.getItem('Expense');
    const expenseArray = JSON.parse(expenses);

    if (expenseArray.length === 0)
        return [];

    const total = expenseArray.reduce((sum, { amount }) => sum + amount, 0);
    return total / expenseArray.length
}
// console.log(getAverageExpense("Food"))

function getExpensesSummary() {
    const total = getTotalExpenses();
    const average = getAverageExpense();
    const food = getTotalExpensesByCategory("Food");
    const transport = getTotalExpensesByCategory("Transportation");
    const utilities = getTotalExpensesByCategory("Utilities");

    return `Total Expenses: ${total.toFixed(3)},
Average Expense: ${average},
By categpry:-Food: GHS ${food}.
             -Transport: GHS ${transport}.
             -Utilities: GHS ${utilities}.`;
}
// console.log(getExpensesSummary())

function updateExpense(expenseId, updatedField) {
    const expenses = localStorage.getItem('Expense')
    const expenseArray = JSON.parse(expenses)

    const { id, ...rest } = getExpense(expenseId)
    if (!id)
        return "Invalid. Enter the right index"

    const targetExpenseIndexById = expenseArray.findIndex(expense => expense.id === expenseId)

    expenseArray[targetExpenseIndexById] = {
        ...rest,
        ...updatedField,
    }
    localStorage.getItem('Expense', JSON.stringify(expenses))

    return `Expenses updated successfully.
            Before update: ${JSON.stringify(rest)}
            After update : ${JSON.stringify(expenseArray[targetExpenseIndexById])}`
}
console.log(updateExpense(expenses[1].id, { category: "Supplies" }));


















































// function updateExpense(id, updatedField) {
//     let localExpenses = localStorage.getItem("Expense");
//     let expenses = JSON.parse(localExpenses)

//     let targetExpense = getExpense(id)
//     if (!targetExpense) {
//         return "Expense not found!"
//     }
//     let targetExpenseIndex = expenses.findIndex((el) => el.id === id)

//     expenses[targetExpenseIndex] = {
//         ...targetExpense,
//         ...updatedField,
//         // ...(updatedField.amount ? {
//         //     amount: convertMoney(updatedField?.amount, "pesewasToCedis")
//         // } : {})
//     }
//     localStorage.setItem("Expense", JSON.stringify(expenses))
//     return (
//         `
//         Expense unpdated successfully
//         Before update : ${JSON.stringify(targetExpense)}
//         After update : ${JSON.stringify(expenses[targetExpenseIndex])}
//          `
//     )
// }

// console.log(updateExpense(expenses[0]?.id, { description: "Something something" }))


















// console.log(getExpenses({amount :{gt: 3000}}));





































// const internetExpense = {
//     id: getRandomID(),
//     description: "Internet Bundle",
//     amount: convertMoney(50, "cedisToPesewas"),
//     date: "9th June 2026",
//     category: "Internet"
// };

// addExpense(internetExpense);

// console.log(JSON.parse(localStorage.getItem("Expense")));





