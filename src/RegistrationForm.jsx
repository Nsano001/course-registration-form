// RegistrationForm.jsx - Start with this template
import React, { useState } from 'react';

function RegistrationForm() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [course, setCourse] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!firstName.trim()) newErrors.firstName = 'First name is required';
    if (!lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = 'Email format is invalid';
    }
    if (!age) {
      newErrors.age = 'Age is required';
    } else if (parseInt(age) < 18) {
      newErrors.age = 'You must be at least 18 years old';
    }
    if (!course) newErrors.course = 'Please select a course';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
     const formErrors = validate();
    if (Object.keys(formErrors).length === 0) {
      setIsSubmitted(true);
      setErrors({});
      setFirstName('');
      setLastName('');
      setEmail('');
      setAge('');
      setCourse('');
    } else {
      setErrors(formErrors);
      setIsSubmitted(false);
    }
    // TODO: Add your validation logic here
    // TODO: Show success message if everything is valid
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Course Registration</h2>
    <label>First Name:</label>
    <input
      type="text"
      value={firstName}
      onChange={(e) => setFirstName(e.target.value)} 
      className='first-name'
    />
    {errors.firstName && <p className="error">{errors.firstName}</p>}
    <br />
      <label>Last Name:</label>
      <input
        type="text"
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
        className='last-name'
      />
      {errors.lastName && <p className="error">{errors.lastName}</p>}
      <br />
      <div className='form-group'>
      <label>Email:</label>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className='email-name'
      />
      </div>
      {errors.email && <p className="error">{errors.email}</p>}
       
      <label>Age:</label>
      <input
        type="number"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        className='age-name'
      />
      {errors.age && <p className="error">{errors.age}</p>}
      <br />
      <label>Course Selection:</label>
      <select value={course} onChange={(e) => setCourse(e.target.value)}>
        <option value="">-- Select a course --</option>
        <option value="React Basics">React Basics</option>
        <option value="Advanced JavaScript">Advanced JavaScript</option>
        <option value="UI/UX Design">UI/UX Design</option>
      </select>
      {errors.course && <p className="error">{errors.course}</p>}
      <br />
      <button type="submit">Register</button>

      {isSubmitted && <p className="success">Registration successful!</p>}

      {/* TODO: Add your form fields here */}
    </form>
  );
}

export default RegistrationForm;