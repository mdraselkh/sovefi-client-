import React, { ReactNode } from "react";

interface ModalProps {
  isOpen: boolean; 
  onClose: () => void; 
  title: string; 
  children: ReactNode; 
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null; 

  return (
    <>
    
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-50"
        onClick={onClose}
      />
      
      
      <div className="fixed inset-0 flex items-center justify-center z-50 ">
        <div
          className="bg-white  w-2/3 max-w-4xl h-[80vh] p-6 rounded-lg shadow-lg "
          onClick={(e) => e.stopPropagation()} 
        >
          
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold ">{title}</h2>
            <button
              onClick={onClose}
              className="text-gray-500 text-3xl hover:text-gray-700"
              aria-label="Close modal"
            >
              &times;
            </button>
          </div>

        
          <div className="overflow-y-auto max-h-[70vh]">{children}</div>
        </div>
      </div>
    </>
  );
};
