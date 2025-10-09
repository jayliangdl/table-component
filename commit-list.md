## 20250921 提交代码包含的features:
-添加了用于日期选择的 CustomDate 组件，支持可配置格式。
-引入了用于日期和时间选择的 CustomDatetime 组件，支持可配置格式。
-创建了用于文本输入的 CustomInput 组件，提供基本功能。
-开发了用于数字输入的 CustomInputNumber 组件，支持格式化选项。
-实现了用于下拉选择的 CustomSelect 组件，支持静态和动态选项加载。
-添加了用于多行文本输入的 CustomTextarea 组件，支持自动调整大小功能。
-创建了用于时间选择的 CustomTime 组件，支持可配置格式。
-添加了用于测试操作按钮功能的 ActionButtonClient 组件。
-开发了用于测试 CustomSelect 的 TestCustomSelect 组件，支持静态和动态配置。
-实现了用于管理语言设置和翻译的 LanguageContext。
-创建了用于处理记录保存和删除的 RecordService，集成了 API 功能。
-定义了多种数据表示的显示配置类型。
-增强了可编辑单元格类型以支持新的输入组件。
-添加了默认翻译的国际化支持。
-实现了数据转换和格式化的实用函数。
-开发了选项加载工具，支持动态和静态选项获取。
-实现了表格中记录“展示”和“编辑”两种状态切换。
-增加了Row组件、EditableCell、ActionButton组件等，将原来Table组件写死字段优化成可动态配置。
-初步实现了编辑、保存（包括编辑后又取消）、删除等前端交互（TODO：未接入后端）
-优化了Table组件中记录从编辑状态恢复回展示状态时，行高一并恢复的问题。

## 20250922 提交代码包含的features:
- 初步使用react-beautiful-dnd实现了表格记录可拖拽方式改变顺序（缺陷：由于表格有字段冻结展示/滚动展示能力，使用了双表格实现，在 拖动记录时，鼠标若拖动冻结字段时，拖动动画仅展示冻结相关字段，可滚动字段未联动。需优化，或不支持在冻结字段的情况下更改记录顺序）。
- 初步描写了整个组件的todo list，列出所有待建设能力。
- 为适配第三方包react-beautiful-dnd，更改react版本从19降级到18

## 20250922 第二次提交代码包含的feature：
初步使用react-beautiful-dnd实现表格表头字段可拖拽切换顺序（但是有问题，每个字段拖拽后，都是更换到表格左边第1个字段）

## 20250922 第三次提交代码包含的feature：
重构表格组件中的列拖拽更改顺序功能，不使用第三方组件实现（react-beautiful-dnd），而使用纯html+js方式实现，移除DroppableColumn，添加DraggableColumn以支持列拖拽功能，更新样式和HTML结构

## 20250923:
重构表格组件（不再使用react-beautiful-dnd第三方包），移除DroppableRow，改为使用原生HTML+TS(JS)实现行拖拽功能（核心DraggableRow组件），更新样式和HTML结构，优化性能

## 20250928:
-实现了 Table2 组件，用于渲染带有分组数据、固定表头和固定列的表格。新的Table2组件是用<div>实现表格，而不是像之前Table组件使用<table>，主要是发现数据分类展示上原Table组件无法满足。所以再开发一个新的Table2组件。
-建立了 EventService，用于管理事件订阅和触发。
-添加了 ColumnRefresh 和 DataFetch 操作处理器，用于动态更新数据。

## 20250928 第二次提交代码包括的feature:
-对Table2组件增加记录在同一个分组下可拖拽，以更改记录顺序的能力（夸组不允许）。

## 20250929
- 实现 GroupByCondition 组件，支持动态配置分组条件和排序方式；添加相关国际化支持；优化样式和交互逻辑；更新常量和工具函数以支持分组功能。（组件使用说明见./doc/GroupByCondition.md）

## 20251001
- 新增行和列的拖拽功能，新增useDraggable自定义Hook，实现可拖拽的行和列属性获取逻辑，支持动态拖拽效果。并在Table2组件中引用此自定义Hook，实现Table2组件的Row和Column级别拖拽，以更改它们位置。

## 20251003
- 新增 EditableCell2 组件，支持多种输入类型（文本、数字、日期、时间等）及自定义渲染，增强单元格编辑功能。
- 新增 Table2GroupSection 组件，讲过原来Table2.tsx组件中的部分内容拆分到Table2GroupSection，让到一个编码文件更小更集中。Table2GroupSection实现分组数据展示，并支持行和列的拖拽操作。
- 增强数据处理能力，新增用于管理可编辑状态和草稿的工具函数。
- 通过使用 memoization 和优化渲染逻辑提升性能。
- 更新类型和接口定义，使 props 管理更加类型安全和清晰。
- 新增Table2Util.ts，实现了可拖拽的自定义Hook(useDraggableProps) 和 字段可编辑的自定义Hook(useEditableColumns)，以简化原来Table2.tsx中的代码量。

## 20251005
- 新增排序功能，添加Sort组件及相关自定义Hook(useSort)，并在Table2和SortDemo中实现排序逻辑；更新EditableCell2、RowCore2和Table2GroupSection以支持排序功能。

## 20251009
- 问题修复：
在字段冻结功能中，目前遇到表记录在滚动条向左移动时能正常工作，但是表头字段在向左滚动时，活动字段本来应该要隐藏在冻结字段下方（即在向左滚动时，若活动字段移动到冻结字段时，应该隐藏掉），但是目前并没有。是穿透过去的。
优化：
优化HeaderCell组件的背景色逻辑，确保在sticky状态下使用自定义背景色。