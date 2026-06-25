import { useStore } from "../store/useStore";

const NotesWidget = () => {
  const notes = useStore((state) => state.notes);
  const setNotes = useStore((state) => state.setNotes);

  return (
    <article className="notes-card">
      <div className="notes-header">
        <h2>All notes</h2>
        <button type="button" onClick={() => setNotes("")}>
          Clear
        </button>
      </div>

      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="This is how I am going to learn MERN Stack in next 3 months."
      />
    </article>
  );
};

export default NotesWidget;
