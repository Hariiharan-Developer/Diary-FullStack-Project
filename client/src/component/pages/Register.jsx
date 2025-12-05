import React from 'react'
import { useFormik } from 'formik'
import { registerSchema } from '../validationSchema/ValidationSchema'
import { FaPaperPlane } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import {useNavigate} from 'react-router-dom'
import {toast} from 'react-toastify'

const Register = () => {
  const navigate = useNavigate()

  const onSubmit = async(values, action) => {
      
  }

  const {
    values,
    errors,
    touched,
    handleBlur,
    handleChange,
    handleSubmit,
    isSubmitting,
  } = useFormik({
    initialValues: {
      name: '',
      email: '',
      password: ''
    },
    validationSchema: registerSchema,
    onSubmit
  })

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>

      <div className="bg-white p-4 rounded shadow w-100" style={{ maxWidth: "480px" }}>
        
        <h2 className="fw-bold text-center mb-1">Register to Continue</h2>
        <p className="text-center text-muted mb-4">Create your secret diary notes securely</p>

        <form onSubmit={handleSubmit} className='text-start'>

          {/* Name */}
          <div className="mb-3">
            <label className="form-label fw-semibold" htmlFor="name">Name</label>
            <input
              onBlur={handleBlur}
              onChange={handleChange}
              value={values.name}
              name="name"
              id="name"
              type="text"
              className={`form-control ${errors.name && touched.name ? "is-invalid" : ""}`}
              placeholder="Enter your name"
            />
            {errors.name && touched.name && (
              <div className="invalid-feedback d-block">{errors.name}</div>
            )}
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label fw-semibold" htmlFor="email">Email</label>
            <input
              onBlur={handleBlur}
              onChange={handleChange}
              value={values.email}
              name="email"
              id="email"
              type="email"
              className={`form-control ${errors.email && touched.email ? "is-invalid" : ""}`}
              placeholder="Enter your email"
            />
            {errors.email && touched.email && (
              <div className="invalid-feedback d-block">{errors.email}</div>
            )}
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label fw-semibold" htmlFor="password">Password</label>
            <input
              onBlur={handleBlur}
              onChange={handleChange}
              value={values.password}
              name="password"
              id="password"
              type="password"
              className={`form-control  ${errors.password && touched.password ? "is-invalid" : ""}`}
              placeholder="Enter password"
            />
            {errors.password && touched.password && (
              <div className="invalid-feedback d-block">{errors.password}</div>
            )}
          </div>

          {/* Submit */}
          <button className="btn btn-dark w-100 mt-3" type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <><FaPaperPlane /> <span className="ms-2">Submitting...</span></>
            ) : (
              "Register"
            )}
          </button>

          {/* Login Link */}
          <p className="text-center mt-3">
            Already have an account?{" "}
            <Link to="/login" className="fw-semibold text-decoration-none">
              Login
            </Link>
          </p>

        </form>
      </div>

    </div>
  )
}

export default Register
