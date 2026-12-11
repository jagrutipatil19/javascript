//for
for (let i = 0; i < 10; i++) {
    const element = i;
    // console.log(element)
}

let a = "hi"
console.log(a.length)
console.log(a.type)
for (let i = 0; i <100; i++) {
    const element = a;
//  console.log(a)   
}

// break & continue
for (let i = 0; i < 20; i++) {
    if(i==5){
    console.log("5 detected")
    break;
    }
    const element = i;
    console.log(i)
    
}
for (let i = 0; i <= 20; i++) {
    if(i==5){
    // console.log("5 detected")
    continue;
    }
    const element = i;
    // console.log(i)
    
}
for (let i = 0; i <= 10; i++) {
    const element = i;
    // console.log(`table of :${i}`)
    for (let j = 0; j <= 10; j++) {
        const element = j;
        // console.log(i +  "*" + j + "=" +  i*j )
         
    }
    
}

// do while loop
let b = 0
do {
    console.log(`print b ${b}`)
    b++;
} while (b<=10);