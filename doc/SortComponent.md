# Sort 组件文档

## 组件简介
`Sort` 是一个用于表格列头排序的 React 组件，支持单字段和多字段排序。它通过鼠标悬停和点击事件触发排序逻辑，并动态更新排序状态。

## 组件逻辑

### 状态管理
- **`sortOrder`**: 当前排序状态，可能的值为：
  - `'asc'`: 升序排序。
  - `'desc'`: 降序排序。
  - `null`: 未排序。
- **`hovered`**: 鼠标是否悬停在组件上。

### 排序逻辑
1. **鼠标悬停**：
   - 当鼠标悬停时，显示默认排序图标（`IconSort`）。
2. **点击排序**：
   - 第一次点击：设置为降序（`desc`），显示 `IconSortDesc`。
   - 第二次点击：设置为升序（`asc`），显示 `IconSortAsc`。
   - 第三次点击：回到未排序状态（`null`），隐藏图标。
3. **事件抛出**：
   - 每次排序状态变化时，通过 `onSortChange` 回调函数抛出事件，包含排序字段和排序顺序。

### 图标渲染
- 根据 `sortOrder` 和 `hovered` 状态动态渲染：
  - `IconSort`: 鼠标悬停时显示。
  - `IconSortAsc`: 升序排序时显示。
  - `IconSortDesc`: 降序排序时显示。

### 样式
- 鼠标悬停时，光标变为手指状态（`pointer`）。
- 排序图标和优先级数字容器具有浅色背景和圆角样式。

## Props

| 属性名           | 类型                                                                 | 默认值       | 描述                                   |
|----------------|----------------------------------------------------------------------|-------------|--------------------------------------|
| `sortKey`      | `string`                                                            | 必填        | 当前排序的唯一标识字段。                     |
| `columnKey`    | `string`                                                            | 必填        | 当前列的唯一标识字段。                       |
| `onSortChange` | `(newSortKey: string, newSortOrder: 'asc' | 'desc' | null) => void` | 必填        | 排序状态变化时的回调函数。                     |
| `disabled`     | `boolean`                                                           | `false`     | 是否禁用排序功能。                          |
| `style`        | `React.CSSProperties`                                               | `undefined` | 自定义样式。                              |
| `className`    | `string`                                                            | `undefined` | 自定义类名。                              |
| `sortPriority` | `number`                                                            | `undefined` | 排序优先级（多字段排序时显示）。                 |
| `totalSortKeys`| `number`                                                            | `0`         | 当前参与排序的字段总数（多于 1 时显示优先级）。       |
| `isMouseOver`  | `boolean`                                                           | `false`     | 是否鼠标悬停在列头（外部控制）。                 |

## 使用示例

### 在 Table2 中的使用
在 `Table2` 组件中，`Sort` 组件结合 `useSort` 自定义 Hook 被用作表头的一部分，用于处理列的排序逻辑。

#### `useSort` 自定义 Hook
`useSort` 是一个用于管理排序逻辑的自定义 Hook，提供以下功能：
- **`sortFields`**: 当前所有排序字段的状态。
- **`handleSortChange`**: 排序变化处理函数。
- **`getSortInfo`**: 获取指定字段的排序信息（排序方向和优先级）。
- **`totalSortKeys`**: 当前参与排序的字段总数。
- **`columnSortEventUnsubscribes`**: 取消订阅函数列表。

#### 示例代码
```tsx
import Sort from './Sort';
import { useSort } from './useSort';

const Table2 = () => {
    const columnsConfig = [
        { columnName: 'name', title: '名称', sortable: true },
        { columnName: 'price', title: '价格', sortable: true },
    ];

    const {
        handleSortChange,
        getSortInfo,
        totalSortKeys,
        sortFields,
    } = useSort(columnsConfig);

    return (
        <div>
            {columnsConfig.map((col) => {
                const sortInfo = getSortInfo(col.columnName);
                return (
                    <div key={col.columnName} style={{ display: 'flex', alignItems: 'center' }}>
                        <span>{col.title}</span>
                        <Sort
                            sortKey={col.columnName}
                            columnKey={col.columnName}
                            onSortChange={handleSortChange}
                            totalSortKeys={totalSortKeys}
                            sortPriority={sortInfo.priority}
                        />
                    </div>
                );
            })}
        </div>
    );
};
```

### 说明
1. **排序字段**：通过 `sortKey` 和 `columnKey` 指定当前列的排序字段。
2. **排序回调**：`onSortChange` 由 `useSort` 提供，用于接收排序状态变化。
3. **多字段排序**：通过 `totalSortKeys` 和 `sortPriority` 控制排序优先级的显示。
4. **事件订阅**：`useSort` 自动订阅排序事件，并在组件卸载时取消订阅。

## 注意事项
- 确保 `onSortChange` 回调函数正确处理排序逻辑。
- 在多字段排序场景下，合理设置 `sortPriority` 和 `totalSortKeys`。
- 如果需要禁用排序功能，设置 `disabled` 为 `true`。