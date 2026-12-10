const users = [
    { name: "Ashish", role: "Developer" },
    { name: "Rahul", role: "Tester" },
    { name: "Amit", role: "Developer" },
    { name: "John", role: "Tester" }
];


const result = users.reduce((prev,curr) => {
    let key = curr.role;
    if(!prev[key])
    {
        prev[key] = []
    }
    prev[key].push(curr)
    return prev
},{})



console.log(result);