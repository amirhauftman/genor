import React, { useState } from 'react';

interface NoteFormProps {
    onSubmit: (content: string) => Promise<boolean>;
    isSubmitting: boolean;
}

export const NoteForm: React.FC<NoteFormProps> = ({ onSubmit, isSubmitting }) => {
    const [content, setContent] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!content.trim()) return;

        const ok = await onSubmit(content);
        if (ok) setContent('');
    };

    return (
        <form onSubmit={handleSubmit} className="note-form">
            <input
                type="text"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write a new note..."
                disabled={isSubmitting}
                className="note-input"
            />
            <button type="submit" disabled={isSubmitting || !content.trim()} className="note-submit-btn">
                {isSubmitting ? 'Adding...' : 'Add Note'}
            </button>
        </form>
    );
};
