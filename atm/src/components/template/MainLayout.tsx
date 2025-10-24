import React from 'react';

type MainLayoutProps = { 
  children?: React.ReactNode 
};
  
const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div >
     <div >
        <div >
          {children}
        </div>
      </div>
     
    </div>
  );
};

export default MainLayout;
