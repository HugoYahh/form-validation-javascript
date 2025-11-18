
export default function setUpFormValidation(){
    const form = document.querySelector('#form')

const fields = [
    {id : "email" , error:"email-error"},
    {id : "country", error:"country-error"},
    {id : "postal-code", error:"postal-code-error"},
    {id:"password", error:"password-error"},
    {id:"passwordconfirmation",error:"password-confirmation-error"},

];

function showError(field,errorSpan){
    if(field.validity.valueMissing){
        errorSpan.textContent = "This field is required";
    } else if (field.validity.typeMismatch){
        errorSpan.textContent = "Invalid format.";
    }else if (
    field.id === "passwordconfirmation" &&
    field.value !== document.getElementById("password").value
  ) {
    field.setCustomValidity("Passwords must match.");
    errorSpan.textContent = "Passwords must match.";
    return;
  } else if(field.id==="password" && field.validity.tooShort){
    errorSpan.textContent="Password must be at least 8 characters long"
  }    
  
  
  else {
    field.setCustomValidity("");
    errorSpan.textContent = "";
  }
}

fields.forEach(({ id, error }) => {
  const input = document.getElementById(id);
  const errorSpan = document.getElementById(error);
  input.addEventListener("input", () => {
    input.setCustomValidity("");
    showError(input, errorSpan);
  });
});

form.addEventListener("submit", (e) => {
  let formValid = true;
  fields.forEach(({ id, error }) => {
    const input = document.getElementById(id);
    const errorSpan = document.getElementById(error);
    input.setCustomValidity("");
    showError(input, errorSpan);
    if (!input.checkValidity()) {
      formValid = false;
    }
  });
  if (!formValid) e.preventDefault();
});
}


