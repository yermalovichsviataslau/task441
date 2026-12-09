function Clear({ deleteIsDone, disabled }) {
  return (
    <button type="button" onClick={deleteIsDone} disabled={disabled}>
      clear is done task
    </button>
  );
}

export default Clear;