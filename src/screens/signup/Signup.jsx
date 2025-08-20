import React from 'react'
import CustomBtn from '../../custom/customBtn'
import { SignUpSchema } from './validation/signUpSchema'
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';



const Signup = () => {
    const navigation = useNavigate()

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(SignUpSchema)
    })
    const submit = (data) => {
        let userData = [];
        try {
            const existingDataString = localStorage.getItem("signUp");
            const parsed = existingDataString ? JSON.parse(existingDataString) : [];
            userData = Array.isArray(parsed) ? parsed : [];
            reset();
        } catch (error) {
            userData = [];
        }
        userData.push(data);
        localStorage.setItem("signUp", JSON.stringify(userData));
        toast.success("Sign up successfully");
        navigation('/login')
    }



    return (
        <div className="flex items-center justify-center h-screen bg-white">
            <div className="border border-gray-200 rounded-lg lg:h-[90vh] max-w-md bg-gray-50 flex flex-col mt-5 p-6">
                <h1 className='text-3xl font-semibold'>Create your PopX account</h1>
                <form className='mt-5' onSubmit={handleSubmit(submit)}>
                    <div className='space-y-3'>
                        <div className='flex flex-col'>
                            <label htmlFor="name" className='text-purple-600'>Full name</label>
                            <input
                                {...register('name')}
                                type="text"
                                placeholder='Enter your name'
                                className='border border-gray-300 rounded-lg py-1 px-3'
                            />
                            {errors.name && <p className="text-red-500">{errors.name.message}</p>}
                        </div>
                        <div className='flex flex-col'>
                            <label htmlFor="Phone No." className='text-purple-600'>Phone number</label>
                            <input
                                {...register('phoneNo')}
                                type="text"
                                placeholder='Enter your phone number'
                                className='border border-gray-300 rounded-lg py-1 px-3'
                            />
                            {errors.phoneNo && (
                                <p className="text-red-500">{errors.phoneNo.message}</p>
                            )}
                        </div>
                        <div className='flex flex-col'>
                            <label htmlFor="email" className='text-purple-600'>Email address</label>
                            <input
                                {...register('email')}
                                type="email"
                                placeholder='Enter your email'
                                className='border border-gray-300 rounded-lg py-1 px-3'
                            />
                            {errors.email && (
                                <p className="text-red-500">{errors.email.message}</p>
                            )}
                        </div>
                        <div className='flex flex-col'>
                            <label htmlFor="password" className='text-purple-600'>Password</label>
                            <input
                                {...register('password')}
                                type="password"
                                placeholder='Enter your password'
                                className='border border-gray-300 rounded-lg py-1 px-3'
                            />
                            {errors.password && (
                                <p className="text-red-500">{errors.password.message}</p>
                            )}
                        </div>
                        <div className='flex flex-col'>
                            <label htmlFor="company name" className='text-purple-600'>Company name</label>
                            <input
                                {...register('companyName')}
                                type="text"
                                placeholder='Enter your company name'
                                className='border border-gray-300 rounded-lg py-1 px-3'
                            />
                            {errors.companyName && <p className='text-red-500'>{errors.companyName.message}</p>}
                        </div>
                        <p>Are you an Agency?</p>
                        <div className='flex gap-3'>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    {...register("agency")}
                                    type="radio"
                                    name="agency"
                                    value="yes"
                                    className="h-4 w-4 text-purple-600 accent-purple-600"
                                />
                                <span>Yes</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    {...register("agency")}
                                    type="radio"
                                    name="agency"
                                    value="yes"
                                    className="h-4 w-4 text-purple-600 accent-purple-600"
                                />
                                <span>No</span>
                            </label>
                        </div>
                        <CustomBtn 
                        className='bg-purple-600 text-white w-full mt-4'>Create Account</CustomBtn>
                        <center className='text-gray-500'>Have an account? <span onClick={() => navigation('/login')} className='text-purple-600 cursor-pointer'>login</span></center>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Signup
