import type { TableContext } from '@/widgets/markdown-editor/model/editor-formatting';

export interface MarkdownToolbarProps {
  active: ReadonlySet<string>;
  allowImages: boolean;
  table: TableContext | null;
}
