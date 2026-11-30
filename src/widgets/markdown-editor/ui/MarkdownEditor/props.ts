export interface MarkdownEditorProps {
  modelValue: string;
  label?: string;
  id?: string;
  documentPath?: string;
  allowImages?: boolean;
  uploadImage?: (file: File, alt: string) => Promise<string>;
}
