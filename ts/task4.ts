


function exampleFunct(name: string, lastname: string, gender?: string): string {
    return `${name} ${lastname} ${gender ? gender : ""}`;
}

console.log(exampleFunct("gungun", "aggarwal"));