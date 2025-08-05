/** Problem -01 ( Divide the Asset ) */
var area = 100;
//write your code here

var result = area / 2;
console.log(result);

/** Problem -02 ( Cycle or Laptop ) */
var money = 45000;
//write your code here
if(money >= 25000){
    console.log("Laptop");
}
else if(money >= 10000){
    console.log("Cycle");
}
else if(money < 10000){
    console.log("Chocolate");
}

/** Problem -03 ( Medicine Planner ) */
var lastDay = 6 ;
//write your code here
for(var myDay = 1 ; myDay <= lastDay; myDay++){
    // console.log(myDay);
        if(myDay % 3 === 0){
        console.log(myDay + ' - medicine');
        }
        else{
            console.log(myDay + ' - rest');
        }
    }

/** Problem 04 - (Delete / Store) */
var fileName= "docx.xpdf";
//write your code here

if(fileName[0] === "#"){
    console.log("Store");
}
else if(fileName === "result.pdf"){
    console.log(fileName);
    console.log("Store")
}
else if(fileName === "data.docx"){
    console.log(fileName);
    console.log("Store")
}
else{
    console.log("Delete");
}

/** Problem 05 - ( PH Email Generator )  */
var student= { name: "mewo" , roll: 96 ,department: "cse"  };
//write your code here

var email = student.name + student.roll + '.' + student.department + "ph.ac.bd";
console.log(email);

/** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;
//write your code here
var presentSalary = startingSalary;
for(var year = 1; year<= experience; year++){
    var increment = presentSalary * 0.05;
    presentSalary = presentSalary + increment;
}

var totalSalary = presentSalary.toFixed(2);
console.log(totalSalary);