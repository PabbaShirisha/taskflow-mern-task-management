import { useEffect, useState } from "react";
import {
  Button, Dialog, DialogActions, DialogContent, DialogTitle,
  FormControl, InputLabel, MenuItem, Select, Stack, TextField
} from "@mui/material";

const emptyForm = {
  title: "", description: "", status: "Todo", priority: "Medium", dueDate: ""
};

export default function TaskDialog({ open, onClose, onSave, task, saving }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || "",
        description: task.description || "",
        status: task.status || "Todo",
        priority: task.priority || "Medium",
        dueDate: task.dueDate ? new Date(task.dueDate).toISOString().slice(0, 10) : ""
      });
    } else {
      setForm(emptyForm);
    }
    setError("");
  }, [task, open]);

  const change = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    if (form.title.trim().length < 3) {
      setError("Title must contain at least 3 characters.");
      return;
    }
    if (form.title.trim().length > 100 || form.description.length > 500) {
      setError("Title (max 100) or description (max 500) is too long.");
      return;
    }
    await onSave({ ...form, title: form.title.trim(), description: form.description.trim(), dueDate: form.dueDate || null });
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <form onSubmit={submit}>
        <DialogTitle>{task ? "Edit task" : "Create a task"}</DialogTitle>
        <DialogContent>
          <Stack spacing={2.2} sx={{ pt: 1 }}>
            <TextField label="Task title" value={form.title} onChange={change("title")} required inputProps={{ maxLength: 100 }} autoFocus />
            <TextField label="Description" value={form.description} onChange={change("description")} multiline minRows={3} inputProps={{ maxLength: 500 }} />
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <FormControl fullWidth>
                <InputLabel>Priority</InputLabel>
                <Select label="Priority" value={form.priority} onChange={change("priority")}>
                  <MenuItem value="Low">Low</MenuItem>
                  <MenuItem value="Medium">Medium</MenuItem>
                  <MenuItem value="High">High</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select label="Status" value={form.status} onChange={change("status")}>
                  <MenuItem value="Todo">Todo</MenuItem>
                  <MenuItem value="In Progress">In Progress</MenuItem>
                  <MenuItem value="Completed">Completed</MenuItem>
                </Select>
              </FormControl>
            </Stack>
            <TextField label="Due date" type="date" value={form.dueDate} onChange={change("dueDate")} InputLabelProps={{ shrink: true }} />
            {error && <div className="form-error">{error}</div>}
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button color="inherit" onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained" disabled={saving}>{saving ? "Saving..." : task ? "Save changes" : "Create task"}</Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
