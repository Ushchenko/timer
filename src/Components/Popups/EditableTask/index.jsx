import "./EditableTask.css";
import { useRef, useState, useEffect } from "react";
import CloseIcon from "@mui/icons-material/Close";

export const EditableTask = ({
  closeItemEditable,
  taskText,
  onSave,
}) => {
  const dialogRef = useRef(null);
  const textareaRef = useRef(null);

  const [taskEditText, setTaskEditText] = useState(taskText);

  useEffect(() => {
    const handeClickClose = (evn) => {
      if (dialogRef.current && !dialogRef.current.contains(evn.target)) {
        closeItemEditable();
      }
    };

    const handleKeyClose = (evn) => {
      if (evn.key === "Escape") closeItemEditable();
    };

    window.addEventListener("mousedown", handeClickClose);
    window.addEventListener("keydown", handleKeyClose);

    return () => {
      window.removeEventListener("mousedown", handeClickClose);
      window.removeEventListener("keydown", handleKeyClose);
    };
  }, [closeItemEditable]);

  useEffect(() => {
    if (textareaRef.current) {
      const el = textareaRef.current;

      el.focus();
      el.style.height = "auto";
      el.style.height = el.scrollHeight + "px";

      requestAnimationFrame(() => {
        el.select();
      });
    }
  }, []);

  return (
    <div ref={dialogRef} className="editable-dialog anchored">
      <form>
        <div className="editable-item__card">
          <textarea
            ref={textareaRef}
            className="editable-item__textarea"
            value={taskEditText}
            onChange={(e) => {
              setTaskEditText(e.target.value);
              e.target.style.height = "auto";
              e.target.style.height = e.target.scrollHeight + "px";
            }}
          />
        </div>

        <div className="actions__btn-wrapper">
          <button
            className="actions__btn -save"
            onClick={(e) => {
              e.preventDefault();
              onSave(taskEditText);
              closeItemEditable();
            }}
          >
            Save
          </button>
          <button
            className="actions__btn -close"
            onClick={() => {
              closeItemEditable();
            }}
          >
            <CloseIcon fontSize="inherit" />
          </button>
        </div>
      </form>
    </div>
  );
};
