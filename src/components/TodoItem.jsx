import { useRef, useState } from "react";
import { MdDelete, MdEdit } from "react-icons/md";

const TodoItem = (props) => {
  const dialog = useRef();
  const [editing, setEditing] = useState();
  const [title, setTitle] = useState(props.todo.title || "");

  const openModal = (isEditing) => {
    setEditing(isEditing);
    dialog.current.showModal();
  };

  const closeModal = () => {
    dialog.current.close();
  };
  const clickOutsideModal = (e) => {
    if (e.target === dialog.current) {
      closeModal();
    }
  };

  const submitForm = (e) => {
    e.preventDefault();
    if (editing) {
      const task = {
        title: title,
        date: props.todo.date,
      };
      props.updateTask(task, props.id);
    } else {
      props.deleteTask(props.id);
    }
    closeModal();
  };

  return (
    <>
      <li className="flex bg-white rounded shadow-sm p-4 mt-4 first:mt-0">
        <div className="flex gap-x-4 mr-auto items-center">
          <div className="h-6 w-6 rounded-full shadow-sm text-white text-sm bg-teal-400 text-center content-center">
            {props.id + 1}
          </div>
          <div>
            <p className="font-semibold">{props.todo.title}</p>
            <p className="text-sm text-gray-400">{props.todo.date}</p>
          </div>
        </div>
        <div className="flex items-center gap-x-2">
          <button
            type="button"
            className="todo-btn"
            onClick={() => openModal(false)}
          >
            <MdDelete />
          </button>
          <button
            type="button"
            className="todo-btn"
            onClick={() => openModal(true)}
          >
            <MdEdit />
          </button>
        </div>
      </li>

      <dialog
        ref={dialog}
        onClick={clickOutsideModal}
        className="rounded-md w-[480px]"
      >
        <form className="p-6" onSubmit={submitForm}>
          <h3 className="font-semibold text-xl">
            {editing ? "Edit Task" : "Do you want to delete?"}
          </h3>
          <div className="mt-2">
            {editing ? (
              <input
                className="focus:outline-none w-full border-2 border-gray-300 rounded-md p-2"
                type="text"
                maxLength="30"
                placeholder="Type something here ..."
                autoFocus
                required
                value={title || ""}
                onChange={(e) => setTitle(e.target.value)}
              />
            ) : (
              "This will permanently delete the task."
            )}
          </div>
          <div className="mt-12 text-end space-x-2">
            <button
              type="button"
              className="rounded-md border border-gray px-3 py-2 hover:bg-gray-100"
              onClick={closeModal}
            >
              Close
            </button>
            <button
              type="submit"
              className={
                "rounded-md border border-gray px-3 py-2 hover:bg-gray-100 transition-all duration-200" +
                (editing
                  ? " bg-green-500 text-white hover:bg-green-700"
                  : " bg-red-500 text-white hover:bg-red-700")
              }
            >
              {editing ? "Confirm" : "Delete"}
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
};
export default TodoItem;
