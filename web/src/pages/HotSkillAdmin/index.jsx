import React, { useState, useEffect, useCallback } from 'react';
import {
  Table,
  Button,
  Card,
  Input,
  Tag,
  Modal,
  Form,
  Typography,
  Space,
  Popconfirm,
  InputNumber,
  Select,
  TextArea,
} from '@douyinfe/semi-ui';
import {
  IconPlus,
  IconSearch,
  IconDelete,
  IconEdit,
} from '@douyinfe/semi-icons';
import { API, showError, showSuccess } from '../../helpers';
import { useTranslation } from 'react-i18next';

const { Title } = Typography;

const HotSkillAdmin = () => {
  const { t } = useTranslation();
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(20);
  const [keyword, setKeyword] = useState('');
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const loadSkills = useCallback(async () => {
    setLoading(true);
    try {
      const url = keyword
        ? `/api/hot_skills/search?keyword=${encodeURIComponent(keyword)}&p=${page}&page_size=${pageSize}`
        : `/api/hot_skills/admin?p=${page}&page_size=${pageSize}`;
      const res = await API.get(url);
      const { success, data } = res.data;
      if (success) {
        setSkills(data.items || []);
        setTotal(data.total || 0);
      }
    } catch (error) {
      showError(t('加载技能列表失败'));
    } finally {
      setLoading(false);
    }
  }, [keyword, page, pageSize, t]);

  useEffect(() => {
    loadSkills();
  }, [loadSkills]);

  const handleCreate = () => {
    setEditingSkill(null);
    setEditModalVisible(true);
  };

  const handleEdit = (skill) => {
    setEditingSkill(skill);
    setEditModalVisible(true);
  };

  const handleDelete = async (id) => {
    try {
      const res = await API.delete(`/api/hot_skills/${id}`);
      if (res.data.success) {
        showSuccess(t('删除成功'));
        loadSkills();
      } else {
        showError(res.data.message);
      }
    } catch (error) {
      showError(t('删除失败'));
    }
  };

  const handleSubmit = async (values) => {
    setSubmitting(true);
    try {
      let res;
      if (editingSkill) {
        res = await API.put('/api/hot_skills/', {
          ...values,
          id: editingSkill.id,
        });
      } else {
        res = await API.post('/api/hot_skills/', values);
      }
      if (res.data.success) {
        showSuccess(editingSkill ? t('更新成功') : t('创建成功'));
        setEditModalVisible(false);
        loadSkills();
      } else {
        showError(res.data.message);
      }
    } catch (error) {
      showError(editingSkill ? t('更新失败') : t('创建失败'));
    } finally {
      setSubmitting(false);
    }
  };

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      width: 60,
    },
    {
      title: t('名称'),
      dataIndex: 'name',
      width: 200,
    },
    {
      title: t('描述'),
      dataIndex: 'description',
      ellipsis: true,
    },
    {
      title: t('来源'),
      dataIndex: 'source',
      width: 120,
      render: (text) =>
        text ? (
          <Tag size='small' color={text.includes('skills.sh') ? 'blue' : 'green'}>
            {text}
          </Tag>
        ) : (
          '-'
        ),
    },
    {
      title: t('安装地址'),
      dataIndex: 'install_url',
      width: 200,
      ellipsis: true,
      render: (text) =>
        text ? (
          <a href={text} target='_blank' rel='noopener noreferrer'>
            {text}
          </a>
        ) : (
          '-'
        ),
    },
    {
      title: t('排序'),
      dataIndex: 'sort_order',
      width: 80,
    },
    {
      title: t('状态'),
      dataIndex: 'status',
      width: 80,
      render: (status) => (
        <Tag color={status === 1 ? 'green' : 'grey'}>
          {status === 1 ? t('启用') : t('禁用')}
        </Tag>
      ),
    },
    {
      title: t('操作'),
      width: 140,
      render: (_, record) => (
        <Space>
          <Button
            icon={<IconEdit />}
            size='small'
            onClick={() => handleEdit(record)}
          />
          <Popconfirm
            title={t('确定删除该技能吗？')}
            onConfirm={() => handleDelete(record.id)}
          >
            <Button icon={<IconDelete />} size='small' type='danger' />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className='mt-[60px] px-2'>
      <Card>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 16,
          }}
        >
          <Title heading={5}>{t('技能管理')}</Title>
          <Space>
            <Input
              prefix={<IconSearch />}
              placeholder={t('搜索技能...')}
              value={keyword}
              onChange={(v) => {
                setKeyword(v);
                setPage(1);
              }}
              showClear
              style={{ width: 240 }}
            />
            <Button icon={<IconPlus />} type='primary' onClick={handleCreate}>
              {t('添加技能')}
            </Button>
          </Space>
        </div>

        <Table
          columns={columns}
          dataSource={skills}
          loading={loading}
          rowKey='id'
          pagination={{
            currentPage: page,
            pageSize: pageSize,
            total: total,
            onPageChange: setPage,
          }}
        />
      </Card>

      <Modal
        title={editingSkill ? t('编辑技能') : t('添加技能')}
        visible={editModalVisible}
        onCancel={() => setEditModalVisible(false)}
        footer={null}
        width={600}
      >
        <Form
          onSubmit={handleSubmit}
          initValues={
            editingSkill || {
              name: '',
              description: '',
              install_url: '',
              source: '',
              icon_url: '',
              sort_order: 0,
              status: 1,
            }
          }
        >
          <Form.Input
            field='name'
            label={t('技能名称')}
            rules={[{ required: true, message: t('请输入技能名称') }]}
          />
          <Form.TextArea field='description' label={t('描述')} rows={3} />
          <Form.Input field='install_url' label={t('安装地址')} />
          <Form.Select
            field='source'
            label={t('来源')}
            optionList={[
              { label: 'skills.sh', value: 'skills.sh' },
              { label: 'clawhub.com', value: 'clawhub.com' },
              { label: t('其他'), value: '' },
            ]}
          />
          <Form.Input field='icon_url' label={t('图标地址')} />
          <Form.InputNumber field='sort_order' label={t('排序')} />
          <Form.Select
            field='status'
            label={t('状态')}
            optionList={[
              { label: t('启用'), value: 1 },
              { label: t('禁用'), value: 0 },
            ]}
          />
          <div style={{ textAlign: 'right', marginTop: 16 }}>
            <Space>
              <Button onClick={() => setEditModalVisible(false)}>
                {t('取消')}
              </Button>
              <Button type='primary' htmlType='submit' loading={submitting}>
                {editingSkill ? t('更新') : t('创建')}
              </Button>
            </Space>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default HotSkillAdmin;
