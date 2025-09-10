"use client";
import { CharacterType } from "@/types/charater";
import { Form, Input, InputNumber, Select, Button, Card } from "antd";
import "./index.less";

const { TextArea } = Input;
const { Option } = Select;

export const CharacterCard = ({
  item,
  onEdit,
  isSelected = false,
  onSelect,
}: {
  item: CharacterType;
  onEdit: (item: CharacterType) => void;
  isSelected: boolean;
  onSelect: (item: CharacterType) => void;
}) => {
  const [form] = Form.useForm();

  const onFinish = (values: any) => {
    console.log("Form values:", values);
  };
  return (
    <Card
      //   draggable

      style={{ width: "300px", minWidth: "300px" }}
      className={`select-none cursor-pointer ${
        isSelected ? "bg-blue-500" : ""
      }`}
      onClick={() => onSelect && onSelect(item)}
    >
      <Form
        disabled
        form={form}
        className="character-card-form"
        layout="horizontal"
        initialValues={item}
        onFinish={onFinish}
      >
        <Form.Item
          label="角色名称"
          name="name"
          rules={[{ message: "请输入角色名称" }]}
        >
          <Input placeholder="请输入角色名称" />
        </Form.Item>

        <Form.Item label="年龄" name="age" rules={[{ message: "请输入年龄" }]}>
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
          rules={[{ message: "请选择性别" }]}
        >
          <Select placeholder="请选择性别">
            <Option value="男">男</Option>
            <Option value="女">女</Option>
            <Option value="其他">其他</Option>
          </Select>
        </Form.Item>

        <Form.Item label="势力" name="force">
          <Input placeholder="请输入所属势力" />
        </Form.Item>
      </Form>
      <Button type="link" onClick={() => onEdit && onEdit(item)}>
        编辑
      </Button>
    </Card>
  );
};
