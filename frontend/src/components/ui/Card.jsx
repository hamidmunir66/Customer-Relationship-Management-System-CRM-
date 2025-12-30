import React from "react";

const Card = ({children}) => {
  return (
    <>
      <div className="bg-glass backdrop-blur-xl rounded-xl p-6 shadow-lg">
        {children}
      </div>
    </>
  );
};

export default Card;
