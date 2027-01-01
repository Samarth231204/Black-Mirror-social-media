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

export function findProfile(name){
    const profileFound =  profiles.find((profile) => profile.name === name);
    if(!profileFound){
        throw new Error(`profile not found: ${name}`)
    }
    return profileFound;
}

export function getAvailableProfiles(){
    return profiles.filter((profile)=> profile.isLocked === false);
}

export function lockPerson(name){
    findProfile(name).isLocked = true;
}

