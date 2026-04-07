import { Card, Typography } from 'antd';

const { Title, Paragraph } = Typography;

const HomePage: React.FC = () => {
  return (
    <div>
      <Title level={2}>欢迎使用</Title>
      <Paragraph>
        这是一个基于 Ant Design 的原型生成模板。
      </Paragraph>
      <Card title="快速开始">
        <Paragraph>
          使用 <code>/pm-prototype</code> 命令来创建新的页面原型。
        </Paragraph>
      </Card>
    </div>
  );
};

export default HomePage;
