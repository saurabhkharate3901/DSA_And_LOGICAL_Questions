
//remove second largest number in the array
// function result(){
// let a = [10,20,30,40,50]
// let newArr=[]
// for(let i=0;i<5;i++){
//     for(let j=i+1;j<5;j++){
//        if(a[i]>a[j]){
//         let temp = a[i]
//         a[i]=a[j]
//         a[j]=temp
//        }
//     }
// }
// console.log(a)
// console.log(a[a.length-2])

// for(let i=0;i<5;i++){
//     if(a[i]!==a[a.length-2]){
//         newArr.push(a[i])
//     }
// }
// console.log(newArr)
// }

//find the nth lrgest number in array
// function result(n){
//     let a = [10,20,30,40,50]
//     let newArr=[]
//     for(let i=0;i<5;i++){
//         for(let j=i+1;j<5;j++){
//            if(a[i]<a[j]){
//             let temp = a[i]
//             a[i]=a[j]
//             a[j]=temp 
//            }
//         }
//     }

//     if (n <= a.length && n > 0) {
//         console.log(`${n}th largest number:`, a[n - 1]);
//     } else {
//         console.log("Invalid input for 'n'.");
//     }
    
//  }
// result(2)

//sorting of array
// let arr =[10,20,30,40,50]
// let start =0;
// let end = arr.length-1;
// while(start<end){
//     let temp = arr[start]
//     arr[start]=arr[end]
//     arr[end]=temp
//     start++;
//     end--;
// }
// console.log(arr)

    
// let str = 'saurabh'
// let s = str.split('')
// let start= 0;
// let end=s.length-1
// while(start<end){
//     let temp = s[start]
//     s[start]=s[end]
//     s[end]=temp
//     start++;
//     end--;
// }
// console.log(s.join(''))


// reverse number 
let num=123;
let sum=0;
let d1;
while(num>0){
    d1=num%10;
    sum=sum*10+d1
    num=parseInt(num/10)
}
console.log(sum);


//find maximum number in array
// let a = [10,20,30,90,50]
// let newArr=[]
// for(let i=0;i<5;i++){
//     for(let j=i+1;j<5;j++){
//        if(a[i]>a[j]){
//         let temp = a[i]
//         a[i]=a[j]
//         a[j]=temp
//        }
//     }
// }
// console.log(a)
// console.log(a[a.length-1])


