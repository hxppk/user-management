export interface User {
  id: number;
  username: string;
  email: string;
  phone: string;
  role: string;
  status: boolean;
  createdAt: string;
}

export const users: User[] = [
  { id: 1, username: 'admin', email: 'admin@example.com', phone: '13800138000', role: '管理员', status: true, createdAt: '2025-01-15 09:30:00' },
  { id: 2, username: 'zhangsan', email: 'zhangsan@example.com', phone: '13800138001', role: '普通用户', status: true, createdAt: '2025-02-20 14:15:00' },
  { id: 3, username: 'lisi', email: 'lisi@example.com', phone: '13800138002', role: '审计员', status: true, createdAt: '2025-03-10 11:00:00' },
  { id: 4, username: 'wangwu', email: 'wangwu@example.com', phone: '13800138003', role: '普通用户', status: false, createdAt: '2025-04-05 16:45:00' },
  { id: 5, username: 'zhaoliu', email: 'zhaoliu@example.com', phone: '13800138004', role: '管理员', status: true, createdAt: '2025-05-12 08:20:00' },
  { id: 6, username: 'sunqi', email: 'sunqi@example.com', phone: '13800138005', role: '普通用户', status: true, createdAt: '2025-06-01 10:00:00' },
  { id: 7, username: 'zhouba', email: 'zhouba@example.com', phone: '13800138006', role: '审计员', status: false, createdAt: '2025-07-18 13:30:00' },
  { id: 8, username: 'wujiu', email: 'wujiu@example.com', phone: '13800138007', role: '普通用户', status: true, createdAt: '2025-08-22 17:10:00' },
  { id: 9, username: 'zhengshiyi', email: 'zhengshiyi@example.com', phone: '13800138008', role: '管理员', status: true, createdAt: '2025-09-30 09:00:00' },
  { id: 10, username: 'qianer', email: 'qianer@example.com', phone: '13800138009', role: '普通用户', status: true, createdAt: '2025-10-14 15:40:00' },
  { id: 11, username: 'chenliang', email: 'chenliang@example.com', phone: '13800138010', role: '审计员', status: true, createdAt: '2025-11-03 11:25:00' },
  { id: 12, username: 'yangfan', email: 'yangfan@example.com', phone: '13800138011', role: '普通用户', status: false, createdAt: '2025-12-08 14:50:00' },
];

export const roles = ['管理员', '普通用户', '审计员'];
