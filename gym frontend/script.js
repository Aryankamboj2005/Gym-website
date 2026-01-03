function toggleMenu(){
  document.getElementById("menu").classList.toggle("open")
}

function showMessage(id,text){
  document.getElementById(id).textContent=text
}

async function sendData(url,data,id){
  showMessage(id,"Processing...")
  await fetch(url,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)})
  showMessage(id,"Saved")
}
