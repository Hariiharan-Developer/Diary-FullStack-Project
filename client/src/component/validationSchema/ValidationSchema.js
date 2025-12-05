import * as yup from 'yup'

const passwordCheck = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@$%&*?])[a-zA-Z!\d@$%&*?]{8,}$/
export const registerSchema = yup.object().shape({
    name:yup.
    string().required('This field is required').min(3, 'minimum 3 character required'),
    email:yup.
    string().required('This field is required').email('invalid email format'),
    password:yup.
    string().required('This field is required').matches(passwordCheck ,'password must contain 8 charcter & 2 uppercase lowercase symbol & number')
})

export const loginSchema =yup.object().shape({
     email:yup.
    string().required('This field is required').email('invalid email format'),
    password:yup.
    string().required('This field is required').matches(passwordCheck ,'password must contain 8 charcter & 2 uppercase lowercase symbol & number')

})