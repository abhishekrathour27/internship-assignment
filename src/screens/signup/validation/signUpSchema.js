import * as yup from 'yup'

export const SignUpSchema = yup.object({
  name: yup.string().min(4).required('Name must be required'),
  phoneNo: yup
    .string()
    .min(10, 'must be 10 digits')
    .max(10, 'must be 10 digits')
    .required('Phone no. must be required'),
  email: yup.string().email().required('Invalid email'),
  password: yup.string().min(6).max(20).required(),
  companyName: yup.string().required(),
  agency: yup.string().required("Please select Yes or No"), // 👈 added
})
