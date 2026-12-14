import './App.css'
import { Formik } from 'formik';

const REGEX = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/;


function App() {

  const validate = (values) => {
    const errors = {};

    if (values.name === "") {
      errors.name = "Required!";
    }

    if (values.email === "") {
      errors.email = "Required!";
    } else if (!REGEX.test(values.email)) {
      errors.email = "Invalid email address";
    }

    if (values.phone === "") {
      errors.phone = "Required!"
    }

    return errors;
  }

  return (
    <div className='app-container'>
      <h1>Contact form:</h1>
      <Formik
        initialValues={{ name: "", email: "", phone: "" }}
        validate={validate}
        onSubmit={(values, { resetForm }) => {
          alert("Add contact successfully!!!");
          resetForm();
        }}
      >
        {({ values, errors, touched, handleChange, handleBlur, handleSubmit }) => (
          <form onSubmit={handleSubmit}>
            <div
              className={`custom-input ${touched.name && errors.name ?
                "custom-input-error" :
                ""
                }`}
            >
              <label htmlFor="name">Name:</label>
              <input
                id="name"
                name="name"
                type="text"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </div>

            {touched.name && errors.name && (
              <p style={{ color: "red" }}>{errors.name}</p>
            )}

            <div
              className={`custom-input ${touched.email && errors.email ?
                "custom-input-error" :
                ""
                }`}
            >
              <label htmlFor="email">Email:</label>
              <input
                id="email"
                name="email"
                type="text"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </div>
            {touched.email && errors.email && (
              <p style={{ color: "red" }}>{errors.email}</p>
            )}

            <div
              className={`custom-input ${touched.phone && errors.phone ?
                "custom-input-error" :
                ""
                }`}
            >
              <label htmlFor="phone">Phone number:</label>
              <input
                id="phone"
                name="phone"
                type="number"
                value={values.phone}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </div>
            {touched.phone && errors.phone && (
              <p style={{ color: "red" }}>{errors.phone}</p>
            )}


            <button type="submit">Send</button>
          </form>
        )}
      </Formik >
    </div>
  )
}

export default App;
