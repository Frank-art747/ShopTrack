/*
-Mutating methods (push, splice, sort, reverse): Modify the original array directly in memory
-Non-mutating methods (slice, concat, map, filter): Leave the original array unchanged and return the brand new array
*/


//Function that filter products with stock > 0
function getInStock(list) {
    return list.filter(product => product.stock > 0)
}

//Function that filter products where 0 < stock <= thredshold
function getLowStock(list, threshold = 5) {
    return list.filter(product => (product.stock > 0) && (product.stock <= threshold))
}

//Function that returns the product or null 
function findById (list, id) {
    return list.filter(product => product.id === id)[0] ?? null
}

//Function that returns the array of names
function getNames(list) {
    return list.map(product => product.name)
}

//Function that return sum of price * stock
function totalInventoryValue(list) {
    return list.reduce((sum, product) => sum + (product.stock * product.price), 0)
}

//Function that groups products by category
function groupByCategory(list) {

    const obj = {};
    list.forEach(product => {
        obj[product.category] ??= []
        obj[product.category].push(product)
    });
    return obj;
}

//Function that return a sorted array of unique tags across all products
function allTags (list) {
    const uniqueTags = [];

    for (const product of list) {
        for (const tag of product.tags) {
            if (uniqueTags.indexOf(tag) === -1) {
                uniqueTags.push(tag)
            } 
        }
    }
    return uniqueTags.sort()
}

//Function that return a new sorted array
function sortByPrice(list, direction) {
    return list.slice().sort((a, b) => direction === 'asc' ? a.price - b.price : b.price - a.price)
}

//Function that return the products with name or tag that match the searched query
function search(list, query) {
    const results = [];
    const newQuery = query.trim().toLowerCase()

    for (const product of list) {
        const nameMatch = product.name.toLowerCase().includes(newQuery)

        let tagMatch = false; 
        for (const tag of product.tags) {
            if(tag.toLowerCase().includes(newQuery)) {
                tagMatch = true;
                break;
            }
        }
        if (nameMatch || tagMatch) results.push(product)
    }
    return results
}

//Function that checks if at least one product in list has a matching category
function hasCategory(list, category) {
    return list.some(product => product.category === category)
}

//Function that checks whether every product in list costs less than or equal to given maximum price
function allAffordable(list, maxPrice) {
    return list.every(product => product.price <= maxPrice)
}

//Function that return the cheapest product from the list
function cheapest(list) {

    let cheapestProduct = list[0];
    for (const product of list) {
        if (product.price < cheapestProduct.price) {
            cheapestProduct = product;
        }
    }
    return cheapestProduct;
}

//Function that return the most expensive product from the list
function mostExpensive(list) {
    let maxProduct = list[0];
    for (const product of list) {
        if(product.price > maxProduct.price) {
            maxProduct = product;
        }
    }
    return maxProduct;
}


//Function that returns a copy of the list with product's stock increased
function restock(list, id, qty) {
    return list.map(product => product.id === id ? {...product, stock: product.stock + qty} : product)
}

//Function that remove product that macthes the id
function removeProduct(list, id) {
    const copy = [...list]
    const index = copy.indexOf(list.filter(product => product.id === id)[0])

    if(index !== -1) {
        copy.splice(index, 1)
    }
    return copy
}

//Function that add new product to the list
function addProduct(list, product) {
    return list.concat([product])

}

//Function that sort the list based on their price
function bubbleSortByStock(list) {
    let temp;
    const copy = [...list];
    for (let i = 0; i < copy.length; i++) {
        for (let j = 0; j < copy.length - 1; j++) {
            if (copy[j].stock > copy[j + 1].stock) {
                temp = copy[j];
                copy[j] = copy[j + 1];
                copy[j + 1] = temp;
            }
        }
        
    }
    return copy;
}
