import React from 'react';
import type { Note } from '../types';

interface NoteListProps {
    notes: Note[];
}

export const NoteList: React.FC<NoteListProps> = ({ notes }) => {
    if (notes.length === 0) {
        return <div className="empty-state">No notes yet. Add one above!</div>;
    }

    return (
        <ul className="note-list">
            {notes.map((note) => (
                <li key={note.id} className="note-item">
                    <small className="note-date">
                        {note.id ? note.id : ''}
                    </small>
                    <p className="note-content">{note.content}</p>

                </li>
            ))}
        </ul>
    );
};
