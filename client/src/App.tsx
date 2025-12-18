import { useEffect, useState } from 'react';
import './App.css';
import { NoteForm } from './components/NoteForm';
import { NoteList } from './components/NoteList';
import type { Note } from './types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/notes';

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isFetching, setIsFetching] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const parseError = async (response: Response) => {
    try {
      const data = await response.json();
      if (data?.error?.message) return data.error.message as string;
      if (typeof data?.error === 'string') return data.error as string;
    } catch (_) {
      // ignore JSON parse errors
    }
    return response.statusText || 'Request failed';
  };

  const fetchNotes = async () => {
    setIsFetching(true);
    setError(null);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        const message = await parseError(response);
        throw new Error(message || 'Failed to fetch notes');
      }
      const data = await response.json();
      setNotes(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setIsFetching(false);
    }
  };

  const addNote = async (content: string): Promise<boolean> => {
    setIsSubmitting(true);
    setError(null);
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ content }),
      });

      if (!response.ok) {
        const message = await parseError(response);
        throw new Error(message || 'Failed to create note');
      }

      const newNote = await response.json();
      // Keep newest-first order consistent with initial fetch
      setNotes((prev) => [newNote, ...prev]);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add note');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div className="app-container">
      <header>
        <h1>My Notes</h1>
      </header>

      <main>
        <div className="card">
          <NoteForm onSubmit={addNote} isSubmitting={isSubmitting} />
        </div>

        {error && <div className="error-message">{error}</div>}

        {isFetching && notes.length === 0 ? (
          <div className="loading">Loading notes...</div>
        ) : (
          <NoteList notes={notes} />
        )}
      </main>
    </div>
  );
}

export default App;
