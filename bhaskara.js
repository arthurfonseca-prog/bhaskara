function functionCalcular() {

let a = parseFloat(document.getElementById("inputA").value);
let b = parseFloat(document.getElementById("inputB").value);
let c = parseFloat(document.getElementById("inputC").value);


let delta = ((b**2)- (4*a*c));
let x1 = ((-b) + Math.sqrt(delta))/(2*a);
let x2 = ((-b) - Math.sqrt(delta))/(2*a);

document.getElementById("spanResp1").innerHTML = x1;

document.getElementById("spanResp2").innerHTML = x2;

}