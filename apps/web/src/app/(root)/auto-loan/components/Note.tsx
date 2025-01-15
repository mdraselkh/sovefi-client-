import Image from "next/image";
import React from "react";

const Note = () => {
  return (
    <div className="container mx-auto px-5 lg:px-0">

   
    <div className=" bg-white shadow-lg border border-gray-100 p-8 flex items-start gap-5">
      <Image src="/noteImg.png" alt="image" width={50} height={50} />
      <div className="flex flex-col items-start gap-3">
        <h3 className="text-text-blue text-2xl font-semibold">Note:</h3>
        <p className="text-lg">
          You can preview all pages of the application by clicking on the
          sections of the progress bar below. After previewing, they must be
          completed in the order they appear.
        </p>
      </div>
    </div>
    </div>
  );
};

export default Note;
