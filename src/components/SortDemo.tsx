import React from 'react';
import Sort from './Sort';
import { useSort } from './useSort'; // 导入自定义Hook
    
const SortDemo: React.FC = () => {
  // 直接使用自定义Hook获取排序相关的状态和方法
  const {
    handleSortChange,
    getSortInfo,
    totalSortKeys,
    sortFields // 可选：用于调试展示
  } = useSort();
  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
        {/* 名称字段 */}
        <div style={{ display: 'flex', alignItems: 'center',height:'40px' }}>
          <span>名称</span>
          <Sort
            sortKey="name"
            columnKey="name"
            onSortChange={handleSortChange}
            style={{ marginLeft: '4px' }}
            sortPriority={getSortInfo('name').priority}
            totalSortKeys={totalSortKeys}
          />
        </div>

        {/* 价格字段 */}
        <div style={{ display: 'flex', alignItems: 'center',height:'40px' }}>
          <span>价格</span>
          <Sort
            sortKey="price"
            columnKey="price"
            onSortChange={handleSortChange}
            style={{ marginLeft: '4px' }}
            sortPriority={getSortInfo('price').priority}
            totalSortKeys={totalSortKeys}
          />
        </div>

        {/* 时间字段 */}
        <div style={{ display: 'flex', alignItems: 'center',height:'40px' }}>
          <span>时间</span>
          <Sort
            sortKey="time"
            columnKey="time"
            onSortChange={handleSortChange}
            style={{ marginLeft: '4px' }}
            sortPriority={getSortInfo('time').priority}
            totalSortKeys={totalSortKeys}
          />
        </div>

        {/* 销量字段 */}
        <div style={{ display: 'flex', alignItems: 'center',height:'40px' }}>
          <span>销量</span>
          <Sort
            sortKey="sales"
            columnKey="sales"
            onSortChange={handleSortChange}
            style={{ marginLeft: '4px' }}
            sortPriority={getSortInfo('sales').priority}
            totalSortKeys={totalSortKeys}
          />
        </div>
      </div>

      {/* 调试信息：显示当前排序状态 */}
      <div style={{ marginTop: '20px', fontSize: '14px', color: '#666' }}>
        <p>当前排序状态：</p>
        <pre style={{ backgroundColor: '#f5f5f5', padding: '10px', borderRadius: '4px' }}>
          {JSON.stringify(sortFields, null, 2)}
        </pre>
        <p style={{ marginTop: '10px' }}>
          参与排序的总字段数：{totalSortKeys}
          {totalSortKeys > 1 ? '（将显示优先级数字）' : '（单字段排序不显示优先级）'}
        </p>
      </div>
    </div>
  );
};

export default SortDemo;