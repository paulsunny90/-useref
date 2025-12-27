import React, { useRef, useEffect } from 'react';

const FormComponent = () => {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);

  // Focus name input on component mount
  useEffect(() => {
    nameRef.current.focus();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Name: ${nameRef.current.value}\nEmail: ${emailRef.current.value}\nPhone: ${phoneRef.current.value}`
    );

    // Clear input fields
    nameRef.current.value = '';
    emailRef.current.value = '';
    phoneRef.current.value = '';

    // Refocus the first input
    nameRef.current.focus();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Name:</label>
        <input type="text" ref={nameRef} placeholder="Enter Name" />
      </div>
      <div>
        <label>Email:</label>
        <input type="email" ref={emailRef} placeholder="Enter Email" />
      </div>
      <div>
        <label>Phone:</label>
        <input type="tel" ref={phoneRef} placeholder="Enter Phone" />
      </div>
      <button type="submit">Submit</button>
    </form>
  );
};

export default FormComponent;
