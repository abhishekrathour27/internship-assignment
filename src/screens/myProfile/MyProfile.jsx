import React from 'react'
import CustomBtn from '../../custom/customBtn'
import { useNavigate } from 'react-router-dom'
import { CircleUserRound } from "lucide-react"
import { toast } from 'sonner';

const MyProfile = () => {
  const navigate = useNavigate();
  const loginData = JSON.parse(localStorage.getItem('login'));

  const handleLogout = () => {
    localStorage.removeItem('login');
    navigate("/login");
    toast.success("Logged out successfully");
  };

  const userName = loginData?.name;

  const firstLetter = userName?.charAt(0).toUpperCase();


  return (
    <div className="flex items-center justify-center h-screen bg-white">
      <div className="border border-gray-200 rounded-lg h-[70vh] lg:h-[90vh] max-w-md bg-gray-50 flex flex-col p-6">
        <h1 className="text-xl font-semibold text-gray-500">Account setting</h1>
        <div className="mt-5 flex gap-5 items-center">
          <div className="bg-[#374151] h-15 w-15 text-xl flex items-center justify-center text-white rounded-full cursor-pointer">
            {
              firstLetter ? <p >{firstLetter}</p> : <CircleUserRound />
            }

          </div>
          <div className="text-gray-500">
            <p>{loginData?.name}</p>
            <p>{loginData?.email}</p>
          </div>
        </div>


        <p className="text-gray-500 mt-10">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quam nihil
          ipsum culpa odit earum esse tempore nulla quaerat expedita aliquid.
        </p>

        {
          loginData && <CustomBtn
            onClick={handleLogout}
            className="bg-red-500 text-white mt-5"
          >
            Logout
          </CustomBtn>
        }


      </div>
    </div>
  );
};

export default MyProfile;
