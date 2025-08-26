import React from 'react';
import { Row, Col, Button } from 'antd';

export default function GridResponsive() {
  return (
    <div style={{ padding: '24px' }}>
      <Row gutter={[16, 16]}>
        <Col xs={24} md={12}>
          <div style={{ background: 'pink', padding: '16px', textAlign: 'center' }}>
            <h1>Welcome</h1>
          </div>
        </Col>
        <Col xs={24} md={12}>
          <div style={{ background: 'lightblue', padding: '16px', textAlign: 'center' }}>
            <Button type="primary">Click Me</Button>
          </div>
        </Col>
      </Row>
    </div>
  );
};