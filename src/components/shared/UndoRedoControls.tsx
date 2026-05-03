import { Button, Space } from "antd";
import { useBuilderStore } from "../../store/builder.store";

export default function UndoRedoControls({
  isLoading,
}: {
  isLoading: boolean;
}) {
  const undo = useBuilderStore((s) => s.undo);
  const redo = useBuilderStore((s) => s.redo);
  const history = useBuilderStore((s) => s.history);

  return (
    <Space style={{ marginBottom: 20 }}>
      <Button onClick={undo} disabled={isLoading || !history.past.length}>
        Undo
      </Button>
      <Button onClick={redo} disabled={isLoading || !history.future.length}>
        Redo
      </Button>
    </Space>
  );
}
