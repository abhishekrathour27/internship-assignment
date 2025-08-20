import React from 'react'
import CustomBtn from '../../custom/customBtn'
import { useNavigate } from 'react-router-dom'

const MyProfile = () => {
  const navigate = useNavigate();
  const loginData = JSON.parse(localStorage.getItem('login'));

  const handleLogout = () => {
    localStorage.removeItem('login');
    navigate("/login");
  };

  return (
    <div className="flex items-center justify-center h-screen bg-white">
      <div className="border border-gray-200 rounded-lg h-[70vh] lg:h-[90vh] max-w-md bg-gray-50 flex flex-col p-6">
        <h1 className="text-xl font-semibold text-gray-500">Account setting</h1>
        <div className="mt-5 flex gap-5 items-center">
          <div className="h-20 w-20 bg-gray-500 rounded-full overflow-hidden">
            <img
              src="\src\assets\profile.avif"
              alt="profile"
              className="h-full w-full object-cover"
            />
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
