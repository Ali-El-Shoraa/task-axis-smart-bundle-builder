import { Card, Button, Typography, Tag, Space, Image } from "antd";
import { PlusOutlined, CheckOutlined } from "@ant-design/icons";
import { environment } from "../../../environment/environment";

const { Text } = Typography;

interface ProductCardProps {
  item: {
    id: string;
    name: string;
    brand?: string;
    description?: string;
    price: number;
    image?: string;
    category: string; // أضفت الكاتيجوري هنا أيضاً
  };
  onAdd: (id: string) => void;
  isSelected?: boolean; // الخاصية الجديدة التي استخدمناها في الصفحة
}

export const ProductCard = ({ item, onAdd, isSelected }: ProductCardProps) => (
  <Card
    hoverable
    className="h-full transition-shadow duration-300 hover:shadow-lg"
    // إضافة إطار ملون إذا كان المنتج مختاراً
    style={{ borderColor: isSelected ? "#1890ff" : undefined }}
    cover={
      item.image && (
        <Image
          fallback={environment.fallback_image_60}
          alt={item.name}
          src={item.image}
          className="h-40 object-cover"
          preview={false} // لتعطيل التكبير داخل الكارد
        />
      )
    }
    actions={[
      <Button
        // تغيير نوع الزر ولونه بناءً على حالة الاختيار
        type={isSelected ? "default" : "primary"}
        danger={isSelected} // يجعله أحمر "Remove" إذا كان مختاراً
        icon={isSelected ? <CheckOutlined /> : <PlusOutlined />}
        block
        style={{ margin: "0 8px", borderRadius: 6 }}
        onClick={() => onAdd(item.id)}
      >
        {isSelected ? "Remove from Build" : "Add to Build"}
      </Button>,
    ]}
  >
    <Card.Meta
      title={
        <Space direction="vertical" size={4}>
          <Text
            strong
            className="text-base truncate block"
            style={{ maxWidth: "100%" }}
          >
            {item.name}
          </Text>
          {item.brand && <Tag color="geekblue">{item.brand}</Tag>}
        </Space>
      }
      description={
        <div className="mt-2 flex justify-between items-end">
          <Text
            className="text-gray-500 line-clamp-2"
            style={{ fontSize: "12px" }}
          >
            {item.description || "High quality component"}
          </Text>
          <Text strong className="text-lg text-blue-600 ml-2">
            ${item.price}
          </Text>
        </div>
      }
    />
  </Card>
);
// import { Card, Button, Typography, Tag, Space, Image } from "antd";
// import { PlusOutlined } from "@ant-design/icons";
// import { environment } from "../../../environment/environment";

// const { Text } = Typography;

// interface ProductCardProps {
//   item: {
//     id: string;
//     name: string;
//     brand?: string;
//     description?: string;
//     price: number;
//     image?: string;
//   };
//   onAdd: (id: string) => void;
// }

// export const ProductCard = ({ item, onAdd }: ProductCardProps) => (
//   <Card
//     hoverable
//     className="h-full transition-shadow duration-300 hover:shadow-lg"
//     cover={
//       item.image && (
//         <Image
//           fallback={environment.fallback_image_60}
//           alt={item.name}
//           src={item.image}
//           className="h-40 object-cover"
//         />
//       )
//     }
//     actions={[
//       <Button
//         type="primary"
//         icon={<PlusOutlined />}
//         block
//         style={{ margin: "0 8px", borderRadius: 6 }}
//         onClick={() => onAdd(item.id)}
//       >
//         Add to Build
//       </Button>,
//     ]}
//   >
//     <Card.Meta
//       title={
//         <Space direction="vertical" size={4}>
//           <Text strong className="text-base">
//             {item.name}
//           </Text>
//           {item.brand && <Tag color="geekblue">{item.brand}</Tag>}
//         </Space>
//       }
//       description={
//         <div className="mt-2 flex justify-between items-end">
//           <Text className="text-gray-500 line-clamp-2">
//             {item.description || "High quality component"}
//           </Text>
//           <Text strong className="text-lg text-blue-600 ml-2">
//             ${item.price}
//           </Text>
//         </div>
//       }
//     />
//   </Card>
// );
