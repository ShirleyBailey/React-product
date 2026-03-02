import React from 'react';

export const LoaderBar: React.FC = () => {
  return (
    <div className="loader-bar" aria-label="Загрузка" role="status">
      <div className="loader-bar-inner" />
    </div>
  );
};

