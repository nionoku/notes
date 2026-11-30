export interface NotesSearchProps {
  query: string;
  tags: readonly string[];
  selectedTags: readonly string[];
  showArchived: boolean;
  showActiveLists: boolean;
}
