import backend_url from "./url";

// READ notes
export const getNotes = async () => {
  const res = await backend_url.get("/readnote");
  return res.data;
};

// CREATE note
export const createNote = async (note) => {
  const res = await backend_url.post("/createnote", note);
  return res.data;
};

// UPDATE note
export const updateNote = async (id, note) => {
  const res = await backend_url.put(`/updatenote/${id}`, note);
  return res.data;
};

// DELETE note
export const deleteNote = async (id) => {
  const res = await backend_url.delete(`/deletenote/${id}`);
  return res.data;
};
