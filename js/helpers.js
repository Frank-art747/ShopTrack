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
        let row = ''
        for (let j = 1; j <= n; j++) {
            row += `${i} * ${j} = ${i * j}\t`
        }
        console.log(row);
        
    }
}