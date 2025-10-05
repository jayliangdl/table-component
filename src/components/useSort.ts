import { useState } from 'react';
import { EventName } from '../types/editableCell';
import {EventService,type CallbackResult,type ColumnChangeHandlerProps} from '../service/EventService';
import { type ColumnConfig } from "../types/editableCell";

// 定义排序字段类型
export interface SortField {
  key: string;
  order: 'asc' | 'desc' | null;
  priority: number;
}

// Hook返回值类型
export interface UseSortReturn {
  sortFields: SortField[]; // 排序字段列表
  handleSortChange: (newSortKey: string, newSortOrder: 'asc' | 'desc' | null) => void; // 排序变化处理函数
  getSortInfo: (key: string) => { order: 'asc' | 'desc' | null; priority: number | undefined }; // 获取字段排序信息
  totalSortKeys: number; // 参与排序的总字段数
  columnSortEventUnsubscribes: (() => void)[]; // 取消订阅函数列表
}

/**
 * 排序逻辑的自定义Hook
 * @returns 排序相关的状态和方法
 */
export const useSort = (columnsConfig?:ColumnConfig[]): UseSortReturn => {
  // 存储所有排序字段的状态
  const [sortFields, setSortFields] = useState<SortField[]>([]);

  // 处理排序变化
  const handleSortChange = (newSortKey: string, newSortOrder: 'asc' | 'desc' | null) => {
    setSortFields(prev => {
      const existingIndex = prev.findIndex(item => item.key === newSortKey);

      if (newSortOrder === null) {
        // 取消排序：移除字段并重新计算优先级
        const newFields = prev.filter(item => item.key !== newSortKey);
        return newFields.map((field, index) => ({ ...field, priority: index + 1 }));
      }

      if (existingIndex > -1) {
        // 已存在字段：仅更新排序方向
        const newFields = [...prev];
        newFields[existingIndex] = { ...newFields[existingIndex], order: newSortOrder };
        return newFields;
      }

      // 新字段：添加到末尾并分配优先级
      const newPriority = prev.length > 0 ? Math.max(...prev.map(item => item.priority)) + 1 : 1;
      return [...prev, { key: newSortKey, order: newSortOrder, priority: newPriority }];
    });
  };

  // 获取指定字段的排序信息
  const getSortInfo = (key: string) => {
    const field = sortFields.find(item => item.key === key);
    return {
      order: field?.order || null,
      priority: field ? field.priority : undefined
    };
  };

  // 计算当前参与排序的总字段数（仅包含已排序的字段）
  const totalSortKeys = sortFields.filter(field => field.order !== null).length;

  const columnSortEventUnsubscribes: (() => void)[] = [];
  if(columnsConfig && columnsConfig.length>0){
      for (let j = 0; j < columnsConfig.length; j++) {
          const columnConfig = columnsConfig[j];
          const columnName = columnConfig.columnName;
          if (columnConfig.sortable) {
          const unsubscribe =
              EventService.substribeEvent<ColumnChangeHandlerProps>(
              `${EventName.onSortChange}__${columnName}`,
              async ({
                  columnName,
                  recordId,
                  newValue,
                  oldValue,
              }): Promise<CallbackResult> => {
                  console.log(`收到排序变化事件，列：${columnName}，新值：${newValue}，旧值：${oldValue}`);
                  return Promise.resolve({result:true});
              });
          // 保存取消订阅函数，以便在适当的时候取消订阅
          columnSortEventUnsubscribes.push(unsubscribe);
          }
    }
  }

  return {
    sortFields,
    handleSortChange,
    getSortInfo,
    totalSortKeys,
    columnSortEventUnsubscribes
  };
};