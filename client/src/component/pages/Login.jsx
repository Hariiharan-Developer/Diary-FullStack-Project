import React from 'react'
import { useFormik } from 'formik'
import { loginSchema, registerSchema } from '../validationSchema/ValidationSchema'
import { FaPaperPlane } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import {useNavigate} from 'react-router-dom'

const Login = () => {
const navigate = useNavigate()
  const onSubmit =async (values, action) => {
    
  }

  const {
    values,
    errors,
    touched,
    handleBlur,
    handleChange,
    handleSubmit,
    isSubmitting
  } = useFormik({
    initialValues: {
      email: '',
      password: ''
    },
    validationSchema: loginSchema,
    onSubmit
  })

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>

      <div className="bg-white p-4 rounded shadow w-100" style={{ maxWidth: "480px" }}>
        
        <h2 className="fw-bold text-center mb-1">Login </h2>
        <p className="text-center text-muted mb-4"> Continue with your secret diary notes securely</p>

        <form onSubmit={handleSubmit} className='text-start'>

          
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
            Don't have an account?{" "}
            <Link to="/register" className="fw-semibold text-decoration-none">
              Register
            </Link>
          </p>

        </form>
      </div>

    </div>
  )
}

export default Login
