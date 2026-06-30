const CalendarButton = ({ task }) => {
  if (!task.dueDate) return null;

  const handleAddToCalendar = (e) => {
    e.stopPropagation();

    const due = new Date(task.dueDate);
    // Format: YYYYMMDD
    const dateStr = due.toISOString().split('T')[0].replace(/-/g, '');
    // All-day event: next day for end date
    const nextDay = new Date(due);
    nextDay.setDate(nextDay.getDate() + 1);
    const endDateStr = nextDay.toISOString().split('T')[0].replace(/-/g, '');

    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: task.title,
      dates: `${dateStr}/${endDateStr}`,
      details: task.description || `Task from TaskFlow — Priority: ${task.priority}, Category: ${task.category}`,
      sf: 'true',
    });

    const url = `https://calendar.google.com/calendar/render?${params.toString()}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <button
      className="task-action-btn calendar"
      onClick={handleAddToCalendar}
      title="Add to Google Calendar"
      aria-label="Add to Google Calendar"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <path d="M10 14l2 2 4-4" />
      </svg>
    </button>
  );
};

export default CalendarButton;
