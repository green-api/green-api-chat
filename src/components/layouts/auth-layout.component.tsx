import { FC, useEffect } from 'react';

import { Layout } from 'antd';
import { Outlet, useNavigate } from 'react-router-dom';

import { Routes } from 'configs';
import { useAppSelector } from 'hooks';
import { selectPlatform, selectUser } from 'store/slices/user.slice';
import { isAuth } from 'utils';
import { IS_MINI_VERSION } from 'utils/query-params';

const AuthLayout: FC = () => {
  const platform = useAppSelector(selectPlatform);
  const user = useAppSelector(selectUser);

  const navigate = useNavigate();

  useEffect(() => {
    if (isAuth(user)) {
      navigate(Routes.main);
    }
  }, [user, navigate]);

  if (IS_MINI_VERSION || platform !== 'web') {
    return <></>;
  }

  return (
    <Layout className="app bg flex-center">
      <Layout.Content className="auth-layout flex-center">
        <Outlet />
      </Layout.Content>
    </Layout>
  );
};

export default AuthLayout;
