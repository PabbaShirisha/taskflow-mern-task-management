import {
  Chip, IconButton, MenuItem, Paper, Select, Stack, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Typography, Tooltip
} from "@mui/material";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import EventOutlinedIcon from "@mui/icons-material/EventOutlined";

const priorityColor = { High: "error", Medium: "warning", Low: "success" };
const statusColor = { Todo: "default", "In Progress": "info", Completed: "success" };

export default function TaskTable({ tasks, onEdit, onDelete, onStatusChange, updatingId }) {
  if (!tasks.length) {
    return (
      <Paper elevation={0} className="empty-state">
        <Typography variant="h6">No tasks found</Typography>
        <Typography color="text.secondary" variant="body2">Try changing your filters or create a new task.</Typography>
      </Paper>
    );
  }

  return (
    <TableContainer component={Paper} elevation={0} className="task-table">
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Task</TableCell>
            <TableCell>Priority</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Due date</TableCell>
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {tasks.map((task) => {
            const overdue = task.dueDate && new Date(task.dueDate) < new Date(new Date().setHours(0, 0, 0, 0)) && task.status !== "Completed";
            return (
              <TableRow key={task._id} hover>
                <TableCell sx={{ minWidth: 210 }}>
                  <Typography fontWeight={700}>{task.title}</Typography>
                  <Typography variant="caption" color="text.secondary" className="description-cell">
                    {task.description || "No description"}
                  </Typography>
                </TableCell>
                <TableCell><Chip size="small" color={priorityColor[task.priority]} label={task.priority} /></TableCell>
                <TableCell sx={{ minWidth: 145 }}>
                  <Select
                    size="small"
                    variant="standard"
                    disableUnderline
                    value={task.status}
                    disabled={updatingId === task._id}
                    onChange={(event) => onStatusChange(task, event.target.value)}
                    sx={{ fontSize: 13, fontWeight: 600 }}
                  >
                    <MenuItem value="Todo">Todo</MenuItem>
                    <MenuItem value="In Progress">In Progress</MenuItem>
                    <MenuItem value="Completed">Completed</MenuItem>
                  </Select>
                  <Chip sx={{ display: "none" }} color={statusColor[task.status]} label={task.status} />
                </TableCell>
                <TableCell sx={{ minWidth: 125 }}>
                  {task.dueDate ? (
                    <Stack direction="row" spacing={0.7} alignItems="center">
                      <EventOutlinedIcon fontSize="small" color={overdue ? "error" : "action"} />
                      <Typography variant="body2" color={overdue ? "error.main" : "text.secondary"}>
                        {new Date(task.dueDate).toLocaleDateString()}
                      </Typography>
                    </Stack>
                  ) : <Typography color="text.disabled" variant="body2">Not set</Typography>}
                  {overdue && <Typography variant="caption" color="error">Overdue</Typography>}
                </TableCell>
                <TableCell align="right">
                  <Tooltip title="Edit task"><IconButton size="small" onClick={() => onEdit(task)}><EditOutlinedIcon fontSize="small" /></IconButton></Tooltip>
                  <Tooltip title="Delete task"><IconButton size="small" color="error" onClick={() => onDelete(task)}><DeleteOutlineIcon fontSize="small" /></IconButton></Tooltip>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
