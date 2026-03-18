import React, { useState, useEffect } from 'react';
import {
  Card,
  Typography,
  Input,
  Tag,
  Empty,
  Spin,
  Banner,
} from '@douyinfe/semi-ui';
import {
  IconSearch,
  IconLink,
  IconCopy,
} from '@douyinfe/semi-icons';
import { API, showError, showSuccess } from '../../helpers';
import { useTranslation } from 'react-i18next';

const { Title, Text, Paragraph } = Typography;

const SkillsPlaza = () => {
  const { t } = useTranslation();
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchKeyword, setSearchKeyword] = useState('');

  useEffect(() => {
    loadSkills();
  }, []);

  const loadSkills = async () => {
    setLoading(true);
    try {
      const res = await API.get('/api/hot_skills');
      const { success, data } = res.data;
      if (success) {
        setSkills(data || []);
      }
    } catch (error) {
      showError(t('加载技能列表失败'));
    } finally {
      setLoading(false);
    }
  };

  const filteredSkills = skills.filter((skill) => {
    if (!searchKeyword) return true;
    const kw = searchKeyword.toLowerCase();
    return (
      skill.name?.toLowerCase().includes(kw) ||
      skill.description?.toLowerCase().includes(kw) ||
      skill.source?.toLowerCase().includes(kw)
    );
  });

  const handleCopyInstallURL = (url) => {
    if (!url) return;
    navigator.clipboard.writeText(url).then(() => {
      showSuccess(t('已复制安装地址'));
    });
  };

  const getSourceColor = (source) => {
    if (!source) return 'grey';
    if (source.includes('skills.sh')) return 'blue';
    if (source.includes('clawhub')) return 'green';
    return 'grey';
  };

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '24px 16px', paddingTop: 'calc(60px + 24px)' }}>
      <div style={{ marginBottom: 24 }}>
        <Title heading={3} style={{ marginBottom: 8 }}>
          {t('技能广场')}
        </Title>
        <Text type='tertiary'>
          {t('发现热门 AI 技能，一键安装到你的工作流中')}
        </Text>
      </div>

      <Banner
        type='info'
        description={t('技能数据来源于 skills.sh 和 clawhub.com，定期同步更新')}
        style={{ marginBottom: 24, borderRadius: 8 }}
        closeIcon={null}
      />

      <Input
        prefix={<IconSearch />}
        placeholder={t('搜索技能名称、描述...')}
        value={searchKeyword}
        onChange={setSearchKeyword}
        style={{ marginBottom: 24, maxWidth: 400 }}
        showClear
      />

      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px 0' }}>
          <Spin size='large' />
        </div>
      ) : filteredSkills.length === 0 ? (
        <Empty
          title={t('暂无技能数据')}
          description={t('管理员可在后台添加热门技能')}
          style={{ padding: '60px 0' }}
        />
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: 16,
          }}
        >
          {filteredSkills.map((skill) => (
            <Card
              key={skill.id}
              style={{
                borderRadius: 12,
                border: '1px solid var(--semi-color-border)',
                transition: 'box-shadow 0.2s',
              }}
              bodyStyle={{ padding: 20 }}
              hoverable
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 12,
                }}
              >
                {skill.icon_url ? (
                  <img
                    src={skill.icon_url}
                    alt={skill.name}
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 8,
                      objectFit: 'cover',
                      flexShrink: 0,
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 8,
                      background:
                        'linear-gradient(135deg, var(--semi-color-primary-light-default), var(--semi-color-primary))',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#fff',
                      fontWeight: 700,
                      fontSize: 18,
                      flexShrink: 0,
                    }}
                  >
                    {skill.name?.charAt(0)?.toUpperCase() || 'S'}
                  </div>
                )}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      marginBottom: 6,
                    }}
                  >
                    <Text
                      strong
                      style={{
                        fontSize: 15,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {skill.name}
                    </Text>
                    {skill.source && (
                      <Tag size='small' color={getSourceColor(skill.source)}>
                        {skill.source}
                      </Tag>
                    )}
                  </div>
                  <Paragraph
                    type='tertiary'
                    style={{
                      fontSize: 13,
                      lineHeight: '1.5',
                      marginBottom: 12,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {skill.description || t('暂无描述')}
                  </Paragraph>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {skill.install_url && (
                      <>
                        <Tag
                          size='small'
                          color='blue'
                          style={{ cursor: 'pointer' }}
                          onClick={() => handleCopyInstallURL(skill.install_url)}
                        >
                          <IconCopy size='small' style={{ marginRight: 4 }} />
                          {t('复制安装地址')}
                        </Tag>
                        <Tag
                          size='small'
                          style={{ cursor: 'pointer' }}
                          onClick={() =>
                            window.open(skill.install_url, '_blank', 'noopener,noreferrer')
                          }
                        >
                          <IconLink size='small' style={{ marginRight: 4 }} />
                          {t('访问')}
                        </Tag>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default SkillsPlaza;
