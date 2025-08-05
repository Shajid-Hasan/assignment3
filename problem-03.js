/** Problem -03 ( Medicine Planner ) */
var lastDay = 6 ;
// var myDay = '';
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

