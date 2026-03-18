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

const HotAppAdmin = () => {
  const { t } = useTranslation();
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(20);
  const [keyword, setKeyword] = useState('');
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editingApp, setEditingApp] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const loadApps = useCallback(async () => {
    setLoading(true);
    try {
      const url = keyword
        ? `/api/hot_apps/search?keyword=${encodeURIComponent(keyword)}&p=${page}&page_size=${pageSize}`
        : `/api/hot_apps/admin?p=${page}&page_size=${pageSize}`;
      const res = await API.get(url);
      const { success, data } = res.data;
      if (success) {
        setApps(data.items || []);
        setTotal(data.total || 0);
      }
    } catch (error) {
      showError(t('加载应用列表失败'));
    } finally {
      setLoading(false);
    }
  }, [keyword, page, pageSize, t]);

  useEffect(() => {
    loadApps();
  }, [loadApps]);

  const handleCreate = () => {
    setEditingApp(null);
    setEditModalVisible(true);
  };

  const handleEdit = (app) => {
    setEditingApp(app);
    setEditModalVisible(true);
  };

  const handleDelete = async (id) => {
    try {
      const res = await API.delete(`/api/hot_apps/${id}`);
      if (res.data.success) {
        showSuccess(t('删除成功'));
        loadApps();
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
      if (editingApp) {
        res = await API.put('/api/hot_apps/', {
          ...values,
          id: editingApp.id,
        });
      } else {
        res = await API.post('/api/hot_apps/', values);
      }
      if (res.data.success) {
        showSuccess(editingApp ? t('更新成功') : t('创建成功'));
        setEditModalVisible(false);
        loadApps();
      } else {
        showError(res.data.message);
      }
    } catch (error) {
      showError(editingApp ? t('更新失败') : t('创建失败'));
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
      title: t('链接地址'),
      dataIndex: 'link_url',
      width: 250,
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
            title={t('确定删除该应用吗？')}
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
          <Title heading={5}>{t('应用管理')}</Title>
          <Space>
            <Input
              prefix={<IconSearch />}
              placeholder={t('搜索应用...')}
              value={keyword}
              onChange={(v) => {
                setKeyword(v);
                setPage(1);
              }}
              showClear
              style={{ width: 240 }}
            />
            <Button icon={<IconPlus />} type='primary' onClick={handleCreate}>
              {t('添加应用')}
            </Button>
          </Space>
        </div>

        <Table
          columns={columns}
          dataSource={apps}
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
        title={editingApp ? t('编辑应用') : t('添加应用')}
        visible={editModalVisible}
        onCancel={() => setEditModalVisible(false)}
        footer={null}
        width={600}
      >
        <Form
          onSubmit={handleSubmit}
          initValues={
            editingApp || {
              name: '',
              description: '',
              link_url: '',
              icon_url: '',
              sort_order: 0,
              status: 1,
            }
          }
        >
          <Form.Input
            field='name'
            label={t('应用名称')}
            rules={[{ required: true, message: t('请输入应用名称') }]}
          />
          <Form.TextArea field='description' label={t('描述')} rows={3} />
          <Form.Input field='link_url' label={t('链接地址')} placeholder='https://' />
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
                {editingApp ? t('更新') : t('创建')}
              </Button>
            </Space>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default HotAppAdmin;
