import { FC } from 'react';

import { Flex, Image, Space, Typography } from 'antd';
import { useTranslation } from 'react-i18next';

import GreenApiLogo from 'assets/Logo_GREEN-API.svg';
import { BRAND_DESCRIPTION, BRAND_IMAGE_URL, IS_WHITE_LABEL } from 'utils/query-params';

const HomeView: FC = () => {
  const { t } = useTranslation();

  return (
    <Flex className="home-view" align="center" justify="center">
      {!IS_WHITE_LABEL && (
        <Space direction="vertical" align="center" style={{ textAlign: 'center' }}>
          <Image
            src={BRAND_IMAGE_URL || GreenApiLogo}
            alt={'Green-API logo'}
            width={350}
            preview={false}
          />
          <Typography.Text style={{ fontSize: 20 }}>
            {BRAND_DESCRIPTION || t('LOGO_TITLE')}
          </Typography.Text>
        </Space>
      )}
    </Flex>
  );
};

export default HomeView;
