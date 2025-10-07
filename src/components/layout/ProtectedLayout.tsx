import React from 'react';
import { Outlet } from 'react-router-dom';
import ProtectedRouter from '../ProtectedRouter';
import Layout from './Layout';

const ProtectedLayout: React.FC = () => {
  return (
    <ProtectedRouter>
      <Layout>
        <Outlet />
      </Layout>
    </ProtectedRouter>
  );
};

export default ProtectedLayout;
