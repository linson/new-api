import React, { useState, useEffect } from 'react';
import {
  Card,
  Typography,
  Empty,
  Spin,
} from '@douyinfe/semi-ui';
import { IconExternalOpen } from '@douyinfe/semi-icons';
import { API, showError } from '../../helpers';
import { useTranslation } from 'react-i18next';

const { Title, Text, Paragraph } = Typography;

const HotApps = () => {
  const { t } = useTranslation();
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadApps();
  }, []);

  const loadApps = async () => {
    setLoading(true);
    try {
      const res = await API.get('/api/hot_apps');
      const { success, data } = res.data;
      if (success) {
        setApps(data || []);
      }
    } catch (error) {
      showError(t('加载应用列表失败'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '24px 16px', paddingTop: 'calc(60px + 24px)' }}>
      <div style={{ marginBottom: 24 }}>
        <Title heading={3} style={{ marginBottom: 8 }}>
          {t('热门应用')}
        </Title>
        <Text type='tertiary'>
          {t('精选推荐应用，助你快速上手 AI 服务')}
        </Text>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px 0' }}>
          <Spin size='large' />
        </div>
      ) : apps.length === 0 ? (
        <Empty
          title={t('暂无推荐应用')}
          description={t('管理员可在后台添加推荐应用')}
          style={{ padding: '60px 0' }}
        />
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: 20,
          }}
        >
          {apps.map((app) => (
            <Card
              key={app.id}
              style={{
                borderRadius: 12,
                border: '1px solid var(--semi-color-border)',
                cursor: app.link_url ? 'pointer' : 'default',
                transition: 'box-shadow 0.2s, transform 0.2s',
              }}
              bodyStyle={{ padding: 24 }}
              hoverable
              onClick={() => {
                if (app.link_url) {
                  window.open(app.link_url, '_blank', 'noopener,noreferrer');
                }
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 16,
                }}
              >
                {app.icon_url ? (
                  <img
                    src={app.icon_url}
                    alt={app.name}
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 12,
                      objectFit: 'cover',
                      flexShrink: 0,
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 12,
                      background:
                        'linear-gradient(135deg, var(--semi-color-primary-light-default), var(--semi-color-primary))',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#fff',
                      fontWeight: 700,
                      fontSize: 22,
                      flexShrink: 0,
                    }}
                  >
                    {app.name?.charAt(0)?.toUpperCase() || 'A'}
                  </div>
                )}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: 8,
                    }}
                  >
                    <Text
                      strong
                      style={{
                        fontSize: 16,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {app.name}
                    </Text>
                    {app.link_url && (
                      <IconExternalOpen
                        size='small'
                        style={{ color: 'var(--semi-color-text-2)', flexShrink: 0 }}
                      />
                    )}
                  </div>
                  <Paragraph
                    type='tertiary'
                    style={{
                      fontSize: 13,
                      lineHeight: '1.6',
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {app.description || t('暂无描述')}
                  </Paragraph>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default HotApps;
