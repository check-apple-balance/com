function sendEmail() {
    var params = {
        enter : document.getElementById("enter").value,
    }
    const serviceID = "service_65m8175" ;   
    const templateID = "template_7t9txjd";

   emailjs.send(serviceID, templateID, params)
   .then (
    res => {
        document.getElementById("enter").value ="";
        console.log(res);
    })
    .catch((err) => console.log(err)); 
}
