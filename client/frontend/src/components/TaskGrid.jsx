import { Box, Button, Card, CardActionArea, CircularProgress, Container, Grid, Typography } from "@mui/material";
import AddIcon from '@mui/icons-material/Add';
import { useCallback, useEffect, useState } from "react";
import AddTask from "../subcomponents/addTask";
import UpdateTask from "../subcomponents/updateTask";
import DeleteIcon from '@mui/icons-material/Delete';
import DeleteTask from "../helper/deleteTask";

function TaskGrid({ onCount }) {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [updateModalOpen, setUpdateModalOpen] = useState(false);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [id, setId] = useState("");

    const handleUpdate = function (id, title, body) {
        setId(id);
        setTitle(title);
        setDescription(body);
        setUpdateModalOpen(true);
    }

    const handleTask = useCallback(() => {
        fetch("http://localhost:3000/task/get")
            .then((response) => response.json())
            .then((data) => {
                setTasks(data.tasks);
                if (onCount) {
                    onCount(data.tasks.length);
                }
                setLoading(false);
            })
            .catch((error) => {
                console.log(error);
                setLoading(false);
            })
    }, [onCount])

    useEffect(() => {
        handleTask();
    }, [handleTask]);

    if (loading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box sx={{ mb: 1 }}>
            <Grid container spacing={3} >
                <Grid item size={{ xs: 12, sm: 6, md: 4, lg: 4 }}>
                    <Card
                        sx={{
                            height: 150,
                            width: '100%',
                            display: "flex",
                            border: "2px dashed #5e5959",
                            bgcolor: "transparent"
                        }}
                    >
                        <CardActionArea onClick={() => setModalOpen(true)}>
                            <AddIcon></AddIcon>
                            <Typography variant="h5" sx={{ mx: 1, fontWeight: "bold" }}>
                                Add Task
                            </Typography>
                        </CardActionArea>
                    </Card>
                </Grid>

                {tasks.map((task, index) => (
                    <Grid item size={{ xs: 12, sm: 6, md: 4, lg: 4 }} key={index}>
                        <Card
                            sx={{
                                height: 150,
                                width: '100%',
                                display: "flex",
                                flexDirection: "column",
                                border: "2px solid #5e5959",
                                bgcolor: "#ecedf0b8"
                            }}
                        >
                            <CardActionArea onClick={() => handleUpdate(task._id, task.title, task.body)}
                                sx={{
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'flex-start',
                                    justifyContent: 'flex-start',
                                    p: 2
                                }}>
                                <Container
                                    maxWidth={false}
                                    sx={{
                                        display: "flex"
                                    }}
                                >
                                    <Typography variant="h5" sx={{
                                        fontWeight: "bold",
                                        mb: 1,
                                        width: '100%',
                                        whiteSpace: 'normal',
                                        wordBreak: 'break-word',
                                        overflow: 'visible',
                                        flexGrow: 3
                                    }}>
                                        {task.title}
                                    </Typography>
                                    <DeleteTask taskId={task._id} onTaskDeleted={handleTask} />
                                </Container>
                                <Box
                                    sx={{
                                        flexGrow: 1,
                                        width: '100%',
                                        overflowY: 'auto',
                                        pr: 1,
                                        '&::-webkit-scrollbar': {
                                            width: '5px',
                                        }
                                    }}
                                >
                                    <Typography
                                        variant="body1"
                                        sx={{
                                            wordBreak: "break-word",
                                            whiteSpace: "pre-wrap" // Preserves line breaks from the database
                                        }}
                                    >
                                        {task.body}
                                    </Typography>
                                </Box>
                            </CardActionArea>
                        </Card>
                    </Grid>
                )
                )}
            </Grid>

            <AddTask open={modalOpen} onClose={() => setModalOpen(false)} onTaskAdded={handleTask} />
            <UpdateTask open={updateModalOpen} onClose={() => setUpdateModalOpen(false)} onTaskAdded={handleTask}
                getTitle={title} getBody={description} getID={id} />
        </Box>
    );
}

export default TaskGrid;