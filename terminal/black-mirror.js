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
swipeYes("Anurag", "Maya");
console.log(swipes);


const hasSwiped = (person1, person2) => {
    return swipes.some((swipe) => swipe.from === person1 &&
    swipe.to === person2);
}
console.log(hasSwiped("Samarth", "Tara"));

const isMatch = (person1, person2) => {
    return hasSwiped(person1, person2) && hasSwiped(person2, person1);
}
console.log(isMatch("Samarth", "Tara"));