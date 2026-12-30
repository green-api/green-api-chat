import { FC } from 'react';

import { Empty } from 'antd';

import DeveloperInstanceAlertDescription from './developer-instance-alert-description.component';
import { IS_MINI_VERSION } from 'utils/query-params';

const DeveloperInstanceAlert: FC = () => {
  return (
    <Empty
      className={`${IS_MINI_VERSION ? 'min-height-320' : 'height-720'} p-10`}
      description={<DeveloperInstanceAlertDescription />}
    />
  );
};

export default DeveloperInstanceAlert;
