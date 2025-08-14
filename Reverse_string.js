
// const str = ['a','bv','dv']

// const newString = str.join('0')

// console.log(newString);

const str = 'hellomynameissaimon'


// by built in functions
function ReverseString(str){
    return str.split('').reverse().join('')

}

// by basics

function revString(str){
   let newString = ''
    for(let i=str.length-1;i>=0;i--){
        newString = newString + str[i]
    }
    return newString
}



console.log('Original String :',str);

console.log('Reversed String :', ReverseString(str));
console.log('Reversed String :', revString(str));
