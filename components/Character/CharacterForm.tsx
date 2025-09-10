"use client";
import { addCharacter, updateCharacter } from "@/server/character";
import { CharacterType } from "@/types/charater";
import { Form, Input, InputNumber, Select, Button, Card } from "antd";

const { TextArea } = Input;
const { Option } = Select;

export const CharacterForm = ({ item }: { item: CharacterType | null }) => {
  const [form] = Form.useForm();

  const onFinish = (values: any) => {
    console.log("Form values:", values);
    addCharacter(values);
    return;
    if (item) {
      updateCharacter({ ...values, id: item.id });
    } else {
      addCharacter(values);
    }
  };

  return (
    <Card title="角色信息" style={{ width: "100%", maxWidth: 600 }}>
      <Form
        form={form}
        layout="vertical"
        initialValues={item || {}}
        onFinish={onFinish}
      >
        <Form.Item
          label="角色名称"
          name="name"
          rules={[{ required: true, message: "请输入角色名称" }]}
        >
          <Input placeholder="请输入角色名称" />
        </Form.Item>

        <Form.Item
          label="年龄"
          name="age"
          rules={[{ required: true, message: "请输入年龄" }]}
        >
          <InputNumber
            placeholder="请输入年龄"
            style={{ width: "100%" }}
            min={0}
            max={200}
          />
        </Form.Item>

        <Form.Item
          label="性别"
          name="gender"
          rules={[{ required: true, message: "请选择性别" }]}
        >
          <Select placeholder="请选择性别">
            <Option value="男">男</Option>
            <Option value="女">女</Option>
            <Option value="其他">其他</Option>
          </Select>
        </Form.Item>

        <Form.Item
          label="描述"
          name="description"
          rules={[{ required: true, message: "请输入角色描述" }]}
        >
          <TextArea
            rows={4}
            placeholder="请输入角色描述"
            maxLength={500}
            showCount
          />
        </Form.Item>

        <Form.Item label="事件" name="events">
          <TextArea
            rows={3}
            placeholder="请输入相关事件"
            maxLength={300}
            showCount
          />
        </Form.Item>

        <Form.Item label="技能" name="skills">
          <TextArea
            rows={3}
            placeholder="请输入技能信息"
            maxLength={300}
            showCount
          />
        </Form.Item>

        <Form.Item label="势力" name="force">
          <Input placeholder="请输入所属势力" />
        </Form.Item>

        <Form.Item label="阶段" name="stage">
          <Input placeholder="请输入当前阶段" />
        </Form.Item>

        <Form.Item label="阶段描述" name="stage_description">
          <TextArea
            rows={3}
            placeholder="请输入阶段描述"
            maxLength={300}
            showCount
          />
        </Form.Item>

        <Form.Item label="物品" name="items">
          <TextArea
            rows={3}
            placeholder="请输入物品信息（JSON格式）"
            maxLength={500}
            showCount
          />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            保存角色信息
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};
