var shopName = '';
console.log(typeof(shopName));

var openingYear = 0;
console.log(typeof(openingYear));

var isOpen = true;
console.log(typeof(isOpen));

var manager = null;
console.log(typeof(manager));

var nextPromo;
console.log(typeof(nextPromo));

var categoriesCount = 4;
console.log(typeof(categoriesCount));

//Function that converts a values to a number and return 0 if the result is NaN
function toNumber (value) {
    var a = typeof(value) === 'string' ? value.replace(',', "") : value
    return Number(a) ? Number(a) : 0
}
console.log(toNumber('15000'));


//Function that return true for "", null, undefined, 0, NaN and an empty array, and false for everything else.
function isEmpty(value) {
    if (Array.isArray(value) && value.length === 0) return true
    return !value ? true : false
}
console.log(isEmpty(0));


//function that logs comparisons with comment explaining each result
function explainComparisons () {
    console.log(0 == "");            // true becaluse "" is going to be changed to number and become 0
    console.log(0 === "");           // false because typeof of 0 and "" are different
    console.log(null == undefined);  // true because == has rule that states that null and undefined are equal
    console.log(null === undefined); // false because typeof values are different
    console.log("5" * "2");          // 10 because * works only on numbers and javascript is going to coerce both string into number
    console.log("5" + 2);            // 52 because 2 is going to changed to a string and there will be string concatenation
    console.log(typeof null);        // object because this is a legacy bug from the first version of javascript which couldn't be fixed without breaking a massive amounts of existing code across the web
    console.log(NaN == NaN);         // false because NaN is defined as not equal to any number including itself
    console.log(1 < 2 < 3);          // true because 1 < 2 evaluates to true, and true is changed to number 1 and 1 < 3 also evaluates to true
    console.log(3 > 2 > 1);          // false because 3 > 2 evaluates to true and true is changed to number 1 and 1 > 1 evaluates to false
    console.log([] == []);           // false because array are objects and objects are compared by their memory reference
    console.log([] + []);            // "" because + only works on numbers or strings so javascript is going to use .toString() turning both arrays into "" and then concatenates "" + "" into ""
}
explainComparisons()


//Function that shows the difference between calling a function declaration before it is defined and calling a function expression before it is defined
function hoistingDemo () {
    sayHello(); // works because function declaration are hoisted
    function sayHello () {
        console.log("Hello, how are you");
    }

    try {
        sayBye(); // throws an error because the function expression can not be hoisted
    } catch (err) {
        console.log(err.message);
    }

    const sayBye = () => {
        console.log("Good bye");   
    }
}
hoistingDemo()