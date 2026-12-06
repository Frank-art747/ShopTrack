//Function return the discount based on the tier
function getDiscountRate (tier) {
    switch (tier) {
        case 'gold':
            return 0.05;
            break;
        case 'silver':
            return 0.10;
            break;
        case 'bronze':
        default:
            return 0;
            break;
    }
}

//Function that return stock status based on the stock value
function stockLabel (stock) {
    if (stock > 20) return 'Plenty';
    else if (stock >= 6 && stock <= 20) return 'In stock';
    else if (stock >= 1 && stock <= 5) return 'Low stock';
    else return 'Out of stock'
}

//Function that return how many products have stock > 0
function countInStock (list) {
    let count = 0
    for (let i = 0; i < list.length; i++) {
        if(list[i].stock > 0) {
            count++;
        }
    }
    return count;
}

//Function that return first product with stock === 0 or null
function findFirstOutOfStock(list) {
    for (let i = 0; i < list.length; i++) {
        if (list[i].stock === 0 || list[i].stock === null) {
            return list[i];
            break;
        }
    }
}

//Function that log every product name except those in the given category
function printNamesExcept(list, category) {
    for (let i = 0; i < list.length; i++) {
        if (list[i].category === category) {
            continue;
        }
        console.log(list[i].name);
    }
}
 
//Function that loops through order.items and return the total qty
function sumQuantities(order) {
    let totalQty = 0;
    for (item of order.items) {
        totalQty += item.qty;
    }
    return totalQty;
}

//Function that find the matching product in list by id, multiply pirce * qty and add it up 
function orderTotal(order, list) {
    let totalCost = 0
    for (let i = 0; i < order.items.length; i++) {
        for (let j = 0; j < list.length; j++) {
            if(order.items[i].productId === list[j].id) {
                totalCost += order.items[i].qty * list[j].price;
                break;
            }
        }
    }
    return totalCost
}

//Function that uses a while loop to log n, n-1, … 1, "Sold out!".
function countdownStock(n) {
    while (n > 0) {
        console.log(n);
        n--;
    }
    console.log('Sold out!');
    
}

//Function that keep asking for a number between 1 and 10 until user gives a valid one, then returns it
function askUntilValid() {
    let num;
    do {
        const input = prompt("Enter a number between 1 and 10");
        if (input === null) return null;
        num = input.trim() === "" ? NaN : Number(input)
    } while (Number.isNaN(num) || num > 10 || num < 1);

    return num;
}

//Function to log an n * n table
function multiplicationTable(n) {
    for (let i = 1; i <= n; i++) {
        let row = '';
        for (let j = 1; j <= n; j++) {
            row += `${i} * ${j} = ${i * j}\t`;
        }
        console.log(row);
        
    }
}

//Function that build the thousands separator
function formatPrice(amount) {
    let count = 0;
    const arr = []
    const value = String(amount);
    for (let i = value.length -1; i >= 0; i--) {
        if(count === 3) {
            arr.push(',')
            count = 0;
        }
        arr.push(value[i])
        count++
    }
    return "RWF " + arr.reverse().join("") 
}

//Function that reformat date
function  formatDate(dateString) {
    const arr = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
    const dateArr = dateString.split("-").reverse()
    return `${dateArr[0]} ${arr[dateArr[1] - 1]} ${dateArr[2]}`
}

//function that change text: "27 inch Monitor" becomes "27-inch-monitor"
function slugify(text) {
    return text.toLowerCase().trim().split(" ").join("-")
}

//Function that takes any number of arguments and return their sum
function sumAll() {
    return [...arguments].reduce((sum, num) => sum + num, 0)

}

//Higher-order function that calls fn the given number of times
function repeat(fn, times) {
    for (let i = 0; i < times; i++) {
        fn(i);
    }
}

//Function that returns a new array where every element has been passed through fn
function applyToEach(list, fn) {
    const newArray = []
    for( let i = 0; i < list.length; i++) {
        newArray.push(fn(list[i]))
    }
    return newArray
}

//Closure
function createIdGenerator(prefix) {
    let count = 0
    return function () {
        count++;
        return `${prefix}${count}`
    }
    //Closure: the inner function retains a live reference to count, preventing it from being garbage collected after createIdGenerator finishes
}

//Function that return an object with increment(), decrement() and getValue() methods that share one private variable.
function makeCounter () {
    let value = 0
    return {
        increment () {
            return ++value;
        },
        decrement () {
            return --value;
        },
        getValue () {
            return value;
        }
    }
}

//Function that returns a new function that only runs fn the first time it is called. Later calls return the first result
function once (fn) {
    let called = false
    let result;

    return function () {
        if(!called) {
            called = true;
            result = fn();
        }
        return result;
    }
}


var city = 'Kigali';
function scopeDemo () {
    var city = 'Bujumbura';
    console.log(city); //logs Bujumbura

    country = 'Rwanda'; // forget var when creating/assigning a new variable inside a function
    console.log(country); //logs Rwanda (JS automatically creates this in the global scope)
    
}
scopeDemo ();
console.log(city); //logs Kigali (global city was never changed by local var city)
console.log(country); //logs Rwanda (forgetting var leaked country into the global scope)

