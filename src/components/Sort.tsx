import { IconSort, IconSortAsc, IconSortDesc } from '../icon/Icons';
import React, { useState } from 'react';
import { columnChangeBaseHandler } from '../service/EventService';
import { EventName } from '../types/editableCell';

export interface SortProps {
    sortKey: string; // 当前排序的 key
    columnKey: string; // 当前列的 key
    onSortChange: (newSortKey: string, newSortOrder: 'asc' | 'desc' | null) => void; // 排序变化的回调
    disabled?: boolean; // 是否禁用排序功能
    style?: React.CSSProperties; // 额外的样式
    className?: string; // 额外的类名
    sortPriority?: number; // 排序优先级（1表示第一位，2表示第二位，以此类推，undefined表示未参与排序）
    totalSortKeys?: number; // 当前参与排序的总字段数（多于1个时显示优先级）
    isMouseOver?: boolean; // 是否鼠标悬停在列头
}

export const Sort: React.FC<SortProps> = ({
    sortKey,
    columnKey,
    onSortChange,
    disabled = false,
    style,
    className,
    sortPriority = undefined, // 显式设置默认值为undefined，避免0干扰
    totalSortKeys = 0, // 显式设置默认值，避免undefined干扰
    isMouseOver = false,
}) => {
    const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | null>(null);
    const [hovered, setHovered] = useState(false);

    const handleSortClick = () => {
        if (disabled) return;

        let newSortOrder: 'asc' | 'desc' | null;
        if (sortOrder === null) {
            newSortOrder = 'desc';
        } else if (sortOrder === 'desc') {
            newSortOrder = 'asc';
        } else {
            newSortOrder = null;
        }

        setSortOrder(newSortOrder);
        onSortChange(columnKey, newSortOrder);

        // 抛出事件
        columnChangeBaseHandler({
            eventName: `${EventName.onSortChange}__${columnKey}`,
            columnName: columnKey,
            recordId: sortKey,
            newValue: newSortOrder,
            oldValue: sortOrder,
            setValue: setSortOrder,
        });
    };

    const renderIcon = () => {
        if (sortOrder === 'asc') {
            return <IconSortAsc />;
        } else if (sortOrder === 'desc') {
            return <IconSortDesc />;
        } else if (hovered || isMouseOver) {            
            return <IconSort />;
        }
        return null;
    };

    // 仅当「有排序状态」或「鼠标悬浮」时才显示内容（排除未参与排序的0值）
    const shouldShowContent = sortOrder !== null || hovered || isMouseOver;

    return (
        <div
            className={className}
            style={{
                display: 'inline-flex',
                alignItems: 'center',
                cursor: hovered || !disabled ? 'pointer' : 'not-allowed',
                padding: '2px 4px', // 确保可交互区域
                ...style,
            }}
            onClick={handleSortClick}
            onMouseEnter={() => !disabled && setHovered(true)}
            onMouseLeave={() => !disabled && setHovered(false)}
        >
            {/* 排序图标和优先级数字容器：仅在需要显示时渲染 */}
            {shouldShowContent && (
                <div
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: 'rgba(0, 0, 0, 0.05)', // 浅色背景
                        borderRadius: '12px', // 接近圆形
                        padding: '0 4px',
                        gap: '2px', // 图标与数字间距
                        minWidth: '16px',
                        minHeight: '16px',
                    }}
                >
                    {renderIcon()}
                    {/* 显示优先级数字：仅当「多字段排序」且「优先级有效」时显示 */}
                    {sortPriority && sortPriority > 0 && totalSortKeys > 1 && (
                        <span
                            style={{
                                fontSize: '13px',
                                lineHeight: 1,
                                color: 'rgba(0, 0, 0, 0.65)',
                            }}
                        >
                            {sortPriority}
                        </span>
                    )}
                </div>
            )}
        </div>
    );
};

export default Sort;