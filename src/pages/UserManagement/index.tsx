import { useState } from 'react';
import {
  Table,
  Button,
  Form,
  Input,
  Select,
  Switch,
  Tag,
  Space,
  Modal,
  message,
  Card,
  Row,
  Col,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { users, roles, type User } from '../../mock/userManagement';

const UserManagement: React.FC = () => {
  const [form] = Form.useForm();
  const [searchForm] = Form.useForm();
  const [dataSource, setDataSource] = useState<User[]>(users);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const handleSearch = (values: Record<string, unknown>) => {
    let filtered = [...users];
    if (values.keyword) {
      const keyword = String(values.keyword).toLowerCase();
      filtered = filtered.filter(
        (u) => u.username.toLowerCase().includes(keyword) || u.email.toLowerCase().includes(keyword)
      );
    }
    if (values.role) {
      filtered = filtered.filter((u) => u.role === values.role);
    }
    if (values.status !== undefined && values.status !== null) {
      filtered = filtered.filter((u) => u.status === values.status);
    }
    setDataSource(filtered);
  };

  const handleReset = () => {
    searchForm.resetFields();
    setDataSource(users);
  };

  const openCreateModal = () => {
    setEditingUser(null);
    form.resetFields();
    form.setFieldValue('status', true);
    setModalOpen(true);
  };

  const openEditModal = (record: User) => {
    setEditingUser(record);
    form.setFieldsValue(record);
    setModalOpen(true);
  };

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields();
      if (editingUser) {
        setDataSource((prev) =>
          prev.map((u) => (u.id === editingUser.id ? { ...u, ...values } : u))
        );
        message.success('用户更新成功');
      } else {
        const newUser: User = {
          ...values,
          id: Math.max(0, ...dataSource.map((u) => u.id)) + 1,
          createdAt: new Date().toLocaleString('zh-CN', { hour12: false }).replace(/\//g, '-'),
        };
        setDataSource((prev) => [...prev, newUser]);
        message.success('用户新增成功');
      }
      setModalOpen(false);
    } catch {
      // validation failed
    }
  };

  const handleDelete = (record: User) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除用户「${record.username}」吗？此操作不可恢复。`,
      onOk() {
        setDataSource((prev) => prev.filter((u) => u.id !== record.id));
        message.success('删除成功');
      },
    });
  };

  const handleToggleStatus = (record: User, checked: boolean) => {
    setDataSource((prev) =>
      prev.map((u) => (u.id === record.id ? { ...u, status: checked } : u))
    );
    message.success(`用户「${record.username}」已${checked ? '启用' : '禁用'}`);
  };

  const columns: ColumnsType<User> = [
    { title: 'ID', dataIndex: 'id', key: 'id', sorter: (a, b) => a.id - b.id, width: 60 },
    { title: '用户名', dataIndex: 'username', key: 'username' },
    { title: '邮箱', dataIndex: 'email', key: 'email' },
    { title: '手机号', dataIndex: 'phone', key: 'phone' },
    {
      title: '角色',
      dataIndex: 'role',
      key: 'role',
      render: (role: string) => {
        const colorMap: Record<string, string> = { '管理员': 'red', '普通用户': 'blue', '审计员': 'green' };
        return <Tag color={colorMap[role]}>{role}</Tag>;
      },
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: boolean, record: User) => (
        <Switch checked={status} onChange={(checked) => handleToggleStatus(record, checked)} />
      ),
    },
    { title: '创建时间', dataIndex: 'createdAt', key: 'createdAt', sorter: (a, b) => a.createdAt.localeCompare(b.createdAt) },
    {
      title: '操作',
      key: 'action',
      render: (_: unknown, record: User) => (
        <Space>
          <Button type="link" onClick={() => openEditModal(record)}>编辑</Button>
          <Button type="link" danger onClick={() => handleDelete(record)}>删除</Button>
        </Space>
      ),
    },
  ];

  return (
    <Card title="用户管理">
      <Form form={searchForm} layout="inline" onFinish={handleSearch} style={{ marginBottom: 16 }}>
        <Form.Item name="keyword" label="关键词">
          <Input.Search placeholder="用户名/邮箱" allowClear />
        </Form.Item>
        <Form.Item name="role" label="角色">
          <Select allowClear placeholder="全部角色" style={{ width: 140 }}>
            {roles.map((r) => (
              <Select.Option key={r} value={r}>{r}</Select.Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item name="status" label="状态">
          <Select allowClear placeholder="全部" style={{ width: 100 }}>
            <Select.Option value={true}>启用</Select.Option>
            <Select.Option value={false}>禁用</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item>
          <Space>
            <Button type="primary" htmlType="submit">查询</Button>
            <Button onClick={handleReset}>重置</Button>
          </Space>
        </Form.Item>
      </Form>

      <Row justify="end" style={{ marginBottom: 16 }}>
        <Col>
          <Button type="primary" onClick={openCreateModal}>新增用户</Button>
        </Col>
      </Row>

      <Table
        columns={columns}
        dataSource={dataSource}
        rowKey="id"
        pagination={{ pageSize: 10, showSizeChanger: true, showTotal: (total) => `共 ${total} 条` }}
      />

      <Modal
        title={editingUser ? '编辑用户' : '新增用户'}
        open={modalOpen}
        onOk={handleModalOk}
        onCancel={() => setModalOpen(false)}
        destroyOnClose
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="username"
            label="用户名"
            rules={[{ required: true, message: '请输入用户名' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="email"
            label="邮箱"
            rules={[{ required: true, message: '请输入邮箱' }, { type: 'email', message: '邮箱格式不正确' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="phone"
            label="手机号"
            rules={[{ required: true, message: '请输入手机号' }, { pattern: /^1\d{10}$/, message: '手机号格式不正确' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="role"
            label="角色"
            rules={[{ required: true, message: '请选择角色' }]}
          >
            <Select>
              {roles.map((r) => (
                <Select.Option key={r} value={r}>{r}</Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item name="status" label="状态" valuePropName="checked">
            <Switch />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default UserManagement;
