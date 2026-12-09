
const params = new URLSearchParams(window.location.search);
const showModal = (key) => params.get(key) || '';
const showInfo = document.querySelector('#results');
if (showInfo){
     if (params.toString()) {
    showInfo.innerHTML = `
        <p><strong>First Name:</strong> ${showModal("firstName")}</p>
        <p><strong>Last Name:</strong> ${showModal("lastName")}</p>
        <p><strong>Email Address:</strong> ${showModal("emailAddress")}</p>
        <p><strong>Mobile Phone:</strong> ${showModal("mobilePhoneNumber")}</p>
        <p><strong>Product type:</strong> ${showModal("productType")}</p>
        <p><strong>Submission Timestamp:</strong> ${showModal("timestamp")}</p>
    `;
     } else {
             showInfo.innerHTML = `<p>No submission data found. Please fill out the <a href="join.html">application form</a> first.</p>`;
         }

   
    }
