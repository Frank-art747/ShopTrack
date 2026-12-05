## `==` vs `===`

In javascript, `==` checks if two numbers are equal after converting them into a common type while `===` compares both value and data type and it does not perform any conversion

```javascript
//Surprising result with ==
console.log(0 == ""); // true ("" is changed into number 0)
console.log(0 === ""); // false (types are different: number vs string)
```