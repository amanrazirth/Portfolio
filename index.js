function sendMail() {
          var params = {
                    name: document.getElementById("name").value,
                    email: document.getElementById("email").value,
                    message: document.getElementById("message").value,
          };
          
}

const serviceID = "service_xlbym59";
const templateID = "template_qndrhgk";

emailjs.send(serviceID, templateID, params)
          .then(
                    res => {
                              document.getElementById("name").value = "";
                              document.getElementById("name").value = "";
                              document.getElementById("name").value = "";
                              console.log(res);
                              alert("your message sent succesfully");
                    }

          )
          .catch((err) => console.log(err));

