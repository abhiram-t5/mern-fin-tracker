import React from "react";
import {HiOutlineX} from "react-icons/hi"


const Modal = ({ children, isOpen, isClose, title }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed top-0 right-0 left-0 z-50 flex justify-center items-center w-full h-[calc(100%-1rem)] max-h-full overflow-y-auto overflow-x-hidden bg-black/40 ">
      <div className="relative p-4 w-full max-w-2xl max-h-full">
        {/* {Modal Content} */}
        <div className="relative bg-surface rounded-lg shadow-sm border border-base">
          {/* {Modal header} */}
          <div className="flex items-center justify-between p-4 md:p-5 border-b rounded-t border-base">
            <h3 className="text-lg font-medium text-primary">
              {title}
            </h3>
            <button
              type="button"
              className="text-muted bg-transparent hover:bg-surface-weak hover:text-primary rounded-lg  text-sm w-8 h-8 inline-flex justify-center items-center cursor-pointer"
              onClick={isClose}
            >
              <HiOutlineX/>
            </button>
          </div>

          {/* {modal body} */}
          <div className="p-4  md:p-5 space-y-4">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
