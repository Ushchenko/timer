import "./FullTask.css";
import { useEffect, useRef, useContext } from "react";
import CloseIcon from "@mui/icons-material/Close";
import { LayerTitleContext } from "../../Context";

export const FullTaks = ({ task, closeFullTask }) => {
  const ftaskOverlayRef = useRef(null);

  const title = useContext(LayerTitleContext);

  useEffect(() => {
    const handeClickClose = (evn) => {
      if (
        ftaskOverlayRef.current &&
        !ftaskOverlayRef.current.contains(evn.target)
      ) {
        closeFullTask();
      }
    };

    const handleKeyClose = (evn) => {
      if (evn.key === "Escape") closeFullTask();
    };

    window.addEventListener("mousedown", handeClickClose);
    window.addEventListener("keydown", handleKeyClose);

    return () => {
      window.removeEventListener("mousedown", handeClickClose);
      window.removeEventListener("keydown", handleKeyClose);
    };
  }, [closeFullTask]);

  return (
    <div className="full-task-page__overlay">
      <div ref={ftaskOverlayRef} className="full-task__wrapper">
        <header className="full-task__header">
          <nav className="ftask-header__nav">
            <ul className="ftask-nav__list">
              <li className="ftask-list__item">{title}</li>
              <li className="ftask-list__item">hello</li>
              <li className="ftask-list__item">
                <button
                  className="actions__btn -close -ftask"
                  onClick={() => {
                    closeFullTask();
                  }}
                >
                  <CloseIcon fontSize="inherit" />
                </button>
              </li>
            </ul>
          </nav>
        </header>
        <div className="full-task__main">
          <div className="ftask-main__wrapper">{task.text}</div>
        </div>
        <div className="full-task__footer"></div>
      </div>
    </div>
  );
};
