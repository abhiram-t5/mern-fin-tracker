import React, { useContext, useState } from 'react'
import { SIDE_MENU_DATA } from '../../utils/data'
import { UserContext } from '../../context/userContext';
import { useNavigate } from 'react-router-dom';
import CharAvtar from '../Cards/CharAvtar';
import Modal from '../Modal';
const SideMenu = ({activeMenu}) => {
  const {user,clearUser}=useContext(UserContext);
  const  navigate=useNavigate();
  const [openLogoutConfirm, setOpenLogoutConfirm] = useState(false);
  const handleClick=(route)=>{
    if(route==="/logout"){
      setOpenLogoutConfirm(true);
      return;
    }
    navigate(route);
  }
  const handleLogout=()=>{
    localStorage.clear("token");
    clearUser();
    navigate("/login"); 
  }
  return (
   <div className='w-64 h-[calc(100vh-61px)] bg-surface border-r border-base p-5 sticky top-[61px] z-20'> 
    <div className='flex flex-col items-center justice-center gap-3 mt-3 mb-7'>
      {user?.profileImageUrl ? (
        <img src={user?.profileImageUrl || ""} alt="Profile Image" className='w-20 h-20 bg-slate-400 rounded-full ' />):<CharAvtar fullName={user?.fullName} width="w-20" height="h-20" style="text-xl"/>}
        <h3 className='text-primary font-medium leading-6'>
          {user?.fullName || ""}
        </h3>
    </div>
    {SIDE_MENU_DATA.map((item,index)=>(
      <button key={`menu_${index}`}
       className={`w-full flex items-center gap-4 text-[15px] ${activeMenu == item.label ? "text-white bg-primary":"text-primary hover:bg-surface-weak"} py-3 px-6 rounded-lg mb-3 border border-base`}
       onClick={()=>handleClick(item.path)}>
        <item.icon className='text-xl'/>
        {item.label}
       </button>))}

    <Modal
      isOpen={openLogoutConfirm}
      isClose={()=> setOpenLogoutConfirm(false)}
      title="Logout"
    >
      <div>
        <p className='text-sm text-primary'>Are you sure you want to logout?</p>
        <div className='flex justify-end gap-3 mt-6'>
          <button
            type='button'
            cursor='pointer'
            className='px-4 py-2 rounded-lg border border-base text-primary hover:bg-surface-weak'
            onClick={()=> setOpenLogoutConfirm(false)}
          >
            Cancel
          </button>
          <button
            type='button'            
            cursor='pointer'
            className='px-4 py-2 rounded-lg bg-primary text-white'
            onClick={handleLogout}
          >
            Yes, Logout
          </button>
        </div>
      </div>
    </Modal>
   </div>
  )
}

export default SideMenu