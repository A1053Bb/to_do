import { Divider, Modal, Typography, TextField, Button } from "@mui/material";
import { Box } from "@mui/material";
import { useEffect, useState } from "react";


const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    borderRadius: 2,
    boxShadow: 24,
    p: 4,
};

export default function UpdateTask({ open, onClose, onTaskAdded, getTitle, getBody, getID }) {
    const [id, setId] = useState("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    
    useEffect(() => {
        setId(getID);
        setTitle(getTitle);
        setDescription(getBody);
    }, [getTitle, getBody, getID]);

    const handleSubmit = async () => {
        try {
            const response = await fetch("http://localhost:3000/task/update/"+id, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    "title": title,
                    "body": description
                })
            });

            if (response.ok){
                setId("");
                setTitle("");
                setDescription("");
                onClose();

                if (onTaskAdded){
                    onTaskAdded();
                }
            }
            else {
                console.log("Not success!!");
            }
        } catch (error) {
            console.log(error);
        }

    }

    return (
        <Modal
            open={open}
            onClose={onClose}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
            slotProps={{
                backdrop: {
                    sx: {
                        backdropFilter: 'blur(4px)',
                        background: 'rgba(0, 0, 0, 0.25)'
                    }
                }
            }}
        >
            <Box sx={style}>
                <Typography id="modal-modal-title" variant="h6" component="h2" sx={{ display: 'flex', justifyContent: 'center', mb: 1 }}>
                    Update Task
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <Typography sx={{ fontSize: 25 }}>
                    Title:
                    <TextField sx={{ display: 'flex', flexGrow: 1, mr: 1 }} id="outlined-basic"
                        label="Title" variant="outlined" size="small" onChange={(e) => setTitle(e.target.value)}
                        defaultValue={title}/>
                </Typography>

                <Typography sx={{ fontSize: 25 }}>
                    Description:
                    <TextField multiline={true} sx={{ display: 'flex', flexGrow: 1, mr: 1 }} id="outlined-basic"
                        label="Description" variant="outlined" size="small" onChange={(e) => setDescription(e.target.value)}
                        defaultValue={description} />
                </Typography>
                <Button sx={{ mt: 2 }} onClick={handleSubmit} variant="contained" color="primary">
                    Update
                </Button>
            </Box>
        </Modal>
    );
}