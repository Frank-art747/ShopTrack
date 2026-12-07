//Function that describe the customer
function describeCustomer(customer) {
    const address = customer.address ? (
        customer.address.city + (customer.address.district ? `, ${customer.address.district}` : "")
    ) : 'unknown';
    return `${customer.name} (${customer.tier}) - ${address}`
}

//Function that normalize the email
function normalizeEmail(email) {
    return email.trim().toLowerCase();
}

//Function to mask the email
function maskEmail(email) {
    let removed = email.slice(1, email.indexOf('@'))
    return email.slice(0,1) + '*'.repeat(removed.length) + email.slice(email.indexOf('@'))

}

//Function that checks if the email is valid
function isValidEmail(email) {
    if (email.includes (' ')) return false;
    const sub = email.slice(email.indexOf("@"));
    return email.includes('@') && email.indexOf('@') === email.lastIndexOf('@') && sub.includes('.')
}

//function that returns initials of name
function getInitials(name) {
    return name.split(' ').map(n => n[0]).join("")
}

//function that count object keys
function countKeys (obj) {
    let count = 0;
    for (let key in obj) {
        if (obj.hasOwnProperty(key)) {
            count += 1
        }
    }
    return count
}

//function that returns object with selected keys
function pick (obj, keys) {
    const newObj = {}
    keys.forEach(key => newObj[key] = obj[key])
    return newObj
}


//function that returns a shallow copy of object
function copyObject (obj) {
    const newObj = {}
    for(const key in obj) {
        newObj[key] = obj[key]
    }
    return newObj
}
// Proof that changing the copy does not change the original:
// const original = { name: "Mouse", price: 25 };
// const copy = copyObject(original);
// copy.price = 30;
// console.log(original.price); // 25
// console.log(copy.price);     // 30 

//function that adds a keys to an object
function addKey(obj, key, value) {
    obj[key] = value
    return obj
}

//function that returns email with matching email
function findCustomerByEmail(list, email) {
    return list.filter(customer => customer.email.trim().toLowerCase() === email.trim().toLowerCase())[0]
}


function customersByTier(list) {

    return {
        gold: list.filter(customer => customer.tier === 'gold'),
        silver: list.filter(customer => customer.tier === 'silver'),
        bronze: list.filter(customer => customer.tier === 'bronze')
    }

}

/*
How JSON.stringfy handles undefined and functions
-Inside an object: The property is completely omitted
-Inside an array: The element is converted to null
*/
function toJsonString (obj) {
    return JSON.stringify(obj, null, 2)
}
function fromJsonString (str) {
    return JSON.parse(str)
}


const shop = {
    name: 'ShopTrack',
    city: 'Kigali',
    openingYear: 2019,
    describe () {
        return `${this.name}, ${this.city}, since ${this.openingYear}`;  
    } 
}
//When describe method is copied into a variable and called on its own, the function loses its this binding to the shop object returning ", undefined, since undefined"