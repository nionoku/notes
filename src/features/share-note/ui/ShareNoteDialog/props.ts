import type { Note } from '@/entities/note/model/note-types';

export interface ShareNoteDialogProps {
  open: boolean;
  note: Note;
}
