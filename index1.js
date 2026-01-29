
let pitchers =["./images/img-1.jpg","./images/img-2.jpg","./images/img-3.jpg"];
let pitcher = document.querySelector('img');
let count =0;
function nex(){
   count++;
   if (count>=pitchers.length){
    count=0;
    pitcher.src=pitchers[count];
   }
   else{
    pitcher.src=pitchers[count];
   }
}
function prev(){
     count--;
   if (count<0){
    count=pitchers.length-1;
    pitcher.src=pitchers[count];
   }
   else{
    pitcher.src=pitchers[count];
   }
}