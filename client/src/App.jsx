import { useCallback, useEffect, useState } from "react";
import {
  Alert, AppBar, Box, Button, Chip, Container, FormControl, InputAdornment,
  InputLabel, MenuItem, Paper, Select, Snackbar, Stack, TextField, Toolbar,
  Typography, CircularProgress
} from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import PendingActionsRoundedIcon from "@mui/icons-material/PendingActionsRounded";
import AutorenewRoundedIcon from "@mui/icons-material/AutorenewRounded";
import AssignmentRoundedIcon from "@mui/icons-material/AssignmentRounded";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import TaskDialog from "./components/TaskDialog.jsx";
import StatCard from "./components/StatCard.jsx";
import TaskTable from "./components/TaskTable.jsx";
import { createTask, deleteTask, getErrorMessage, getStats, getTasks, updateTask } from "./services/api.js";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, todo: 0, inProgress: 0, completed: 0, overdue: 0 });
  const [filters, setFilters] = useState({ search: "", status: "All", priority: "All" });
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [updatingId, setUpdatingId] = useState("");
  const [notice, setNotice] = useState({ open: false, message: "", severity: "success" });

  const notify = (message, severity = "success") => setNotice({ open: true, message, severity });

  const refresh = useCallback(async () => {
    try {
      const [taskResponse, statsResponse] = await Promise.all([
        getTasks(filters),
        getStats()
      ]);
      setTasks(taskResponse.data.data);
      setStats(statsResponse.data.data);
    } catch (error) {
      notify(getErrorMessage(error), "error");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { refresh(); }, [refresh]);

  const openCreate = () => { setSelectedTask(null); setDialogOpen(true); };
  const openEdit = (task) => { setSelectedTask(task); setDialogOpen(true); };

  const saveTask = async (payload) => {
    setSaving(true);
    try {
      if (selectedTask) {
        await updateTask(selectedTask._id, payload);
        notify("Task updated successfully");
      } else {
        await createTask(payload);
        notify("Task created successfully");
      }
      setDialogOpen(false);
      await refresh();
    } catch (error) {
      notify(getErrorMessage(error), "error");
    } finally {
      setSaving(false);
    }
  };

  const removeTask = async (task) => {
    if (!window.confirm(`Delete "${task.title}"? This action cannot be undone.`)) return;
    try {
      await deleteTask(task._id);
      notify("Task deleted successfully");
      await refresh();
    } catch (error) {
      notify(getErrorMessage(error), "error");
    }
  };

  const changeStatus = async (task, status) => {
    setUpdatingId(task._id);
    try {
      await updateTask(task._id, { status });
      await refresh();
    } catch (error) {
      notify(getErrorMessage(error), "error");
    } finally {
      setUpdatingId("");
    }
  };

  return (
    <Box minHeight="100vh" pb={5}>
      <AppBar position="static" color="inherit" elevation={0} className="topbar">
        <Toolbar>
          <Box className="brand-mark"><AssignmentRoundedIcon /></Box>
          <Typography variant="h6" sx={{ ml: 1, fontWeight: 800, letterSpacing: "-.4px" }}>TaskFlow</Typography>
          <Chip label="Workspace" size="small" sx={{ ml: 2, bgcolor: "#eef2ff", color: "#4f46e5", fontWeight: 700 }} />
          <Box flexGrow={1} />
          <Typography variant="body2" color="text.secondary" className="topbar-caption">Stay organized. Get things done.</Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ pt: { xs: 3, md: 5 } }}>
        <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ sm: "center" }} spacing={2} mb={3}>
          <Box>
            <Typography variant="h4">My tasks</Typography>
            <Typography color="text.secondary" sx={{ mt: 0.7 }}>Plan your work and keep track of your progress.</Typography>
          </Box>
          <Button variant="contained" size="large" startIcon={<AddRoundedIcon />} onClick={openCreate}>Create task</Button>
        </Stack>

        <Box className="stats-grid">
          <StatCard label="Total tasks" value={stats.total} icon={<AssignmentRoundedIcon />} tint="#eef2ff" helper="All tasks in workspace" />
          <StatCard label="To do" value={stats.todo} icon={<PendingActionsRoundedIcon />} tint="#fff7e8" helper="Waiting to be started" />
          <StatCard label="In progress" value={stats.inProgress} icon={<AutorenewRoundedIcon />} tint="#eaf4ff" helper="Currently being worked on" />
          <StatCard label="Completed" value={stats.completed} icon={<CheckCircleOutlineRoundedIcon />} tint="#e9f8f1" helper="Successfully finished" />
          <StatCard label="Overdue" value={stats.overdue} icon={<WarningAmberRoundedIcon />} tint="#fff0f0" helper="Past due date, not completed" />
        </Box>

        <Paper elevation={0} className="filter-panel">
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }}>
            <TextField
              fullWidth
              size="small"
              placeholder="Search tasks..."
              value={filters.search}
              onChange={(event) => setFilters((current) => ({ ...current, search: event.target.value }))}
              InputProps={{ startAdornment: <InputAdornment position="start"><SearchRoundedIcon color="action" /></InputAdornment> }}
            />
            <FormControl size="small" sx={{ minWidth: { md: 160 } }}>
              <InputLabel>Status</InputLabel>
              <Select label="Status" value={filters.status} onChange={(event) => setFilters((current) => ({ ...current, status: event.target.value }))}>
                <MenuItem value="All">All statuses</MenuItem>
                <MenuItem value="Todo">Todo</MenuItem>
                <MenuItem value="In Progress">In Progress</MenuItem>
                <MenuItem value="Completed">Completed</MenuItem>
              </Select>
            </FormControl>
            <FormControl size="small" sx={{ minWidth: { md: 150 } }}>
              <InputLabel>Priority</InputLabel>
              <Select label="Priority" value={filters.priority} onChange={(event) => setFilters((current) => ({ ...current, priority: event.target.value }))}>
                <MenuItem value="All">All priorities</MenuItem>
                <MenuItem value="High">High</MenuItem>
                <MenuItem value="Medium">Medium</MenuItem>
                <MenuItem value="Low">Low</MenuItem>
              </Select>
            </FormControl>
            <Button color="inherit" onClick={() => setFilters({ search: "", status: "All", priority: "All" })}>Reset</Button>
          </Stack>
        </Paper>

        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mt: 3, mb: 1.5 }}>
          <Typography variant="h6">Task list <Typography component="span" color="text.secondary" variant="body2">({tasks.length})</Typography></Typography>
          <Button size="small" onClick={refresh}>Refresh</Button>
        </Stack>

        {loading ? (
          <Box display="flex" justifyContent="center" py={8}><CircularProgress /></Box>
        ) : (
          <TaskTable tasks={tasks} onEdit={openEdit} onDelete={removeTask} onStatusChange={changeStatus} updatingId={updatingId} />
        )}
      </Container>

      <TaskDialog open={dialogOpen} onClose={() => setDialogOpen(false)} onSave={saveTask} task={selectedTask} saving={saving} />
      <Snackbar open={notice.open} autoHideDuration={4000} onClose={() => setNotice((current) => ({ ...current, open: false }))} anchorOrigin={{ vertical: "top", horizontal: "right" }}>
        <Alert severity={notice.severity} variant="filled" onClose={() => setNotice((current) => ({ ...current, open: false }))}>{notice.message}</Alert>
      </Snackbar>
    </Box>
  );
}
