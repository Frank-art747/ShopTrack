import { getDiscountRate } from "./helpers.js";

//function that Returns true if customerId is a non-empty string, items is a non-empty array, and every item has a productId string and a qty that is a positive whole number.
function isValidOrderInput(input) {
    return input.customerId !== "" && input.items.length > 0 && input.items.every(item => item.productId.length > 0 && Number.isInteger(item.qty) && item.qty > 0)
}

//function that calculates the order total
function calculateOrderTotal(order, list, customerList) {
    const customer = customerList.find(c => c.id === order.customerId)
    const discountRate = getDiscountRate(customer.tier)

    let sum = 0;
    for(let i = 0; i < order.items.length; i++) {
        const orderItem = order.items[i]

        for(let j = 0; j < list.length; j++) {
            if (list[j].id === orderItem.productId) {
                sum += list[j].price * orderItem.qty
                break;
            }
        }
    }
    const subtotal = Math.round(sum)
    const discount = Math.round(subtotal * discountRate)
    const total = Math.round(subtotal - discount)

    return {subtotal, discount, total}
}

//function that count by status
function countByStatus(orderList) {
    return {
        pending: orderList.filter(order => order.status === 'pending').length,
        shipped: orderList.filter(order => order.status === 'shipped').length,
        delivered: orderList.filter(order => order.status === 'delivered').length,
        cancelled: orderList.filter(order => order.status === 'cancelled').length
    }
}

//function that returns orders that belong to specific customer
function ordersForCustomer(orderList, customerId) {
    return orderList.filter(order => order.customerId === customerId)
}

//function that calculates the total amount spent by customer
function totalSpentByCustomer(orderList, list, customerList, customerId) {

    if (!customerList.some(c => c.id === customerId)) return 0;

    const customerOrders = orderList.filter(order => order.customerId === customerId && order.status === 'delivered')

    let sum = 0
    customerOrders.forEach(order => {
        const {total} = calculateOrderTotal(order, list, customerList)
        sum += total
    })
    return sum
    
}


//function that returns the customer who spent the most
function bestCustomer(orderList, list, customerList) {
    let bestCustomer = customerList[0]
    let maxSpent = totalSpentByCustomer(orderList, list, customerList, bestCustomer.id)

    for (let i = 1; i < customerList.length; i++) {
        const currentCustomer = customerList[i]
        const currentSpent = totalSpentByCustomer(orderList, list, customerList, currentCustomer.id)

        if (currentSpent > maxSpent) {
            maxSpent = currentSpent
            bestCustomer = currentCustomer
        }
    }
    return bestCustomer
}