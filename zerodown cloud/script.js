function connectApp(){
let url=document.getElementById("appurl").value;

if(url==""){
alert("Enter URL");
return;
}

document.getElementById("appname").innerText=url;

// flash connected
document.getElementById("connectFlash").style.display="flex";

setTimeout(()=>{
document.getElementById("connectFlash").style.display="none";

// show AI predicting
document.getElementById("aiLoader").style.display="block";

},800);

// hide AI loader after 2 sec
setTimeout(()=>{
document.getElementById("aiLoader").style.display="none";
},2800);
}


function simulateFailure(){

document.getElementById("popup").style.display="flex";
let t=document.getElementById("text");

// AI prediction
t.innerHTML="AI analyzing cloud...";
document.getElementById("prediction").innerText="Analyzing";

setTimeout(()=>{
t.innerHTML=" AI Prediction: High failure risk";
document.getElementById("prediction").innerText="High risk detected";
document.getElementById("threat").innerText="Medium";
},2000);

setTimeout(()=>{
t.innerHTML=" Crash likely in AWS region";
document.getElementById("appstatus").innerText="Warning";
},4000);

setTimeout(()=>{
t.innerHTML=" AWS REGION CRASH!";
document.getElementById("cloud").innerText="Migrating...";
},6000);

// MIGRATION PROGRESS
setTimeout(()=>{
t.innerHTML=" Migrating to Azure... 30%";
},7500);

setTimeout(()=>{
t.innerHTML=" Migrating to Azure... 70%";
},9000);

setTimeout(()=>{
t.innerHTML=" Migrating to Azure... 100%";
},11000);

// SUCCESS
setTimeout(()=>{
document.getElementById("cloud").innerText="Azure";
document.getElementById("prediction").innerText="Stable";
document.getElementById("appstatus").innerText="Running";
document.getElementById("health").innerText="Stable";
document.getElementById("threat").innerText="Low";

t.innerHTML="✔ Successfully migrated to AZURE<br>✔ ZERO DOWNTIME ACHIEVED";
},12500);

// popup close
setTimeout(()=>{
document.getElementById("popup").style.display="none";
},15500);

}


function simulateAttack(){

document.getElementById("popup").style.display="flex";
let t=document.getElementById("text");

t.innerHTML=" AI monitoring traffic...";

setTimeout(()=>{
t.innerHTML=" Suspicious activity detected";
},2000);

setTimeout(()=>{
t.innerHTML=" Cyber attack detected!";
},4000);

setTimeout(()=>{
t.innerHTML="Blocking attacker...";
},6000);

setTimeout(()=>{
t.innerHTML="✔ System secured<br>✔ Running safely";
},8000);

setTimeout(()=>{
document.getElementById("popup").style.display="none";
},11000);
}
document.getElementById("prediction").innerText="Stable on Azure";
