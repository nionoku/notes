import type { Note } from '@/entities/note/model/note-types';

export interface NoteContentViewProps {
  note: Note;
  anchor?: string;
}
