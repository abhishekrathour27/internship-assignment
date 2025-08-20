import React from 'react'
import CustomBtn from '../../custom/customBtn'
import { useNavigate } from 'react-router-dom'

const LandingPage = () => {

  const navigation = useNavigate();


  return (
    <div className="flex items-center justify-center h-screen bg-white">
      <div className="border border-gray-200 rounded-lg lg:h-[90vh] max-w-md bg-gray-50 flex flex-col justify-between p-6">
        <div className="flex flex-col items-center gap-4 mt-10">
          <div className="h-10 w-10 rounded-full bg-yellow-400 flex items-center justify-center text-white font-bold">
            1
          </div>
          <div className="h-10 w-10 rounded-full bg-yellow-400 flex items-center justify-center text-white font-bold">
            2
          </div>
        </div>
        <div className="text-center mb-10">
          <h1 className="text-xl font-semibold text-gray-800">
            Welcome to PopX
          </h1>
          <p className="text-sm text-gray-500 mt-2">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <CustomBtn onClick={() => navigation('/signup')}
              className="w-full py-3 rounded cursor-pointer bg-purple-600 text-white font-medium hover:bg-purple-700">
              Create Account
            </CustomBtn>
            <CustomBtn onClick={() => navigation('/login')}
              className="w-full py-3 rounded cursor-pointer bg-purple-200 text-purple-800 font-medium hover:bg-purple-300">
              Already Registered? Login
            </CustomBtn>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LandingPage
