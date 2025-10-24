import { useState } from "react";

function Button() {
  let formData = {
    fullName: "salam",
    email: "",
    message: ""
  };

  const [state, setState] = useState();

  function testAlert(event, param) {
    event.preventDefault();
    console.log(formData);
  }

  const inputHandler = (e) =>
    formData = {
      ...formData,
      [e.target.name]: e.target.value
    };

  return (
    <form onSubmit={(e) => testAlert(e, "Murad")}>
      <h1>test: {formData.fullName}</h1>

      <input type="text" name="fullName" onChange={inputHandler} />
      <input type="text" name="email" onChange={inputHandler} />
      <input type="text" name="message" onChange={inputHandler} />
      
      <button>Button</button>
    </form>
  );
}

export default Button;
