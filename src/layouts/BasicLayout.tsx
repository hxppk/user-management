import { useState } from 'react';
import { Layout, Menu, Input } from 'antd';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import type { MenuProps } from 'antd';

const { Header, Content, Sider } = Layout;

const headerMenuItems: MenuProps['items'] = [
  { key: '/design', label: '设计' },
  { key: '/develop', label: '研发' },
  { key: '/components', label: '组件' },
  { key: '/blog', label: '博客' },
  { key: '/resources', label: '资源' },
  { key: '/mirror', label: '国内镜像' },
];

const siderMenuItems: MenuProps['items'] = [
  {
    key: 'design-mode',
    label: '设计模式 - 探索',
    type: 'group',
    children: [
      { key: '/home', label: '概览' },
      { key: '/template', label: '模板文档' },
      {
        key: '/template-form',
        label: '表单页',
      },
      { key: '/template-workspace', label: '工作台' },
      {
        key: '/template-list',
        label: '列表页',
        children: [
          { key: '/user-management', label: '用户管理' },
        ],
      },
    ],
  },
  {
    key: 'result-pages',
    label: '结果页',
    type: 'group',
    children: [
      { key: '/result-success', label: '成功页' },
      { key: '/result-fail', label: '失败页' },
    ],
  },
  {
    key: 'exception',
    label: '异常页',
    type: 'group',
    children: [
      { key: '/403', label: '403' },
      { key: '/404', label: '404' },
      { key: '/500', label: '500' },
    ],
  },
  {
    key: 'other',
    label: '其他',
    type: 'group',
    children: [
      { key: '/global-rules', label: '全局规则' },
      { key: '/navigation', label: '导航' },
      { key: '/message-feedback', label: '消息与反馈' },
      { key: '/empty-state', label: '空状态' },
    ],
  },
];

const BasicLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleHeaderClick: MenuProps['onClick'] = ({ key }) => {
    navigate(key);
  };

  const handleSiderClick: MenuProps['onClick'] = ({ key }) => {
    navigate(key);
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header
        style={{
          display: 'flex',
          alignItems: 'center',
          padding: '0 24px',
          background: '#fff',
          borderBottom: '1px solid #f0f0f0',
        }}
      >
        <span style={{ fontSize: 20, fontWeight: 700, marginRight: 48, color: '#1677ff' }}>
          Ant Design
        </span>
        <Input.Search
          placeholder="输入关键字搜索"
          style={{ width: 280, marginRight: 'auto' }}
          allowClear
        />
        <Menu
          mode="horizontal"
          selectedKeys={[location.pathname]}
          items={headerMenuItems}
          onClick={handleHeaderClick}
          style={{ border: 'none', background: 'transparent' }}
        />
      </Header>
      <Layout>
        <Sider
          width={250}
          style={{
            background: '#fff',
            borderRight: '1px solid #f0f0f0',
            overflow: 'auto',
            height: 'calc(100vh - 64px)',
            position: 'sticky',
            top: 0,
          }}
        >
          <Menu
            mode="inline"
            selectedKeys={[location.pathname]}
            items={siderMenuItems}
            onClick={handleSiderClick}
            style={{ border: 'none' }}
          />
        </Sider>
        <Content style={{ margin: 0, background: '#f5f5f5', minHeight: 'calc(100vh - 64px)' }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default BasicLayout;
