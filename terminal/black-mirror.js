const profiles = [
    {
        name: "Aman",    
        age: 55,
        city: "Noida",
        isLocked: false
        },
    {
        name: "Samarth",
        age: 21,
        city: "Ambala",
        isLocked: false    
    },
    {
        name: "Tara",
        age: 24,
        city: "Ambala",
        isLocked: false
    },
    {
        name: "Maya",
        age: 54,
        city: "Delhi",
        isLocked: false
    }
]

const swipes = [];
const swipeYes = (from, to) => {
    swipes.push({from, to});
}

swipeYes("Samarth", "Tara");
console.log(swipes);