let states = [
    "Andhra Pradesh",
    "Bihar",
    "Karnataka",
    "Odisha",
    "Uttar Pradesh",
    "Maharashtra",
    "Assam",
    "Kerala",
    "Tamil Nadu",
    "Gujarat"
];

let result = states.filter(state => {
    let firstLetter = state[0].toLowerCase();
    return !['a','e','i','o','u'].includes(firstLetter);
});

console.log(result);