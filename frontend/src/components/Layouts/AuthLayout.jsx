import React, { useContext } from "react";
import CARD_1 from "../../assets/images/card1.png";
import CARD_2 from "../../assets/images/card2.png";
import { LuTrendingUpDown } from "react-icons/lu";
import { ThemeContext } from "../../context/themeContext";
import { HiOutlineSun, HiOutlineMoon } from "react-icons/hi2";

function AuthLayout({ children }) {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <div className="flex">
      <div className="w-screen h-screen md:w-[60vw] px-12 pt-8 pb-12">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl font-semibold text-primary">FinTracker</h2>
          <button
            aria-label="Toggle theme"
            className="ml-auto text-primary border border-base rounded-md px-3 py-1.5 hover:bg-surface-weak"
            onClick={toggleTheme}
            cursor='pointer'
          >
            {theme === 'dark' ? <HiOutlineSun className='text-xl'/> : <HiOutlineMoon className='text-xl'/>}
          </button>
        </div>
        {children}
      </div>

      <div className={`hidden md:block w-[40vw] h-screen ${theme === 'dark' ? 'bg-surface' : 'bg-violet-50'} bg-auth-bg-img bg-cover bg-no-repeat bg-center overflow-hidden p-8 relative`}>
        <div className="w-48 h-48 rounded-[40px] bg-purple-600 absolute -top-7 -left-5"></div>
        <div className="w-48 h-56 rounded-[40px] border-[20px] border-fuchsia-600 absolute top-[20%] -right-10"></div>
        <div className="w-48 h-48 rounded-[40px] bg-violet-500 absolute -bottom-7 -left-5"></div>

        <div className="grid grid-cols-1 z-20">
          <StatsInfoCard
            icon={<LuTrendingUpDown />}
            label="Track your Income & Expense"
            value="430,000"
            color="bg-primary"
          />
        </div>

        <img
          src={theme === 'dark' ? CARD_2 : CARD_1}
          className="w-64 lg:w-[90%] absolute bottom-10 shadow-lg shadow-blue-400/15 rounded-[50px]"
        />
      </div>
    </div>
  );
}

export default AuthLayout;

const StatsInfoCard = ({ icon, label, value, color }) => {
  return (
    <div className="flex gap-10 bg-surface rounded-xl shadow-purple-400/10 border border-base z-10 relative">
      <div
        className={`w-12 h-12 justify-center flex items-center absolute top-3 left-5 text-[26px] text-white ${color} rounded-full drop-shadow-lg`}
      >
        {icon}
      </div>

      <div
        className={`w-18 h-18 flex items-center justify-center text-[20px] text-primary ${label} `}
      >
        <h6 className="absolute left-22 text-xs mb-8 text-muted">{label}</h6>
        <span className="text-[22px]  mb-[-20px] absolute left-22">
          ${value}
        </span>
      </div>
    </div>
  );
};
