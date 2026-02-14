import { Button } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';

export default function DeleteTask({taskId,onTaskDeleted}) {

    const handleDelete = async (e) => {
        e.stopPropagation();
        try {
            const response = await fetch("http://localhost:3000/task/delete/"+taskId, {
                method: "DELETE"
            });

            if (response.ok){
                if (onTaskDeleted){
                    onTaskDeleted();
                }
            }
            else {
                console.log("Deletion failed!!");
            }
        } catch (error) {
            console.log("Fatal error while deleting!!");
        }
    }
    return (
        <Button variant="contained" color="error" sx={{ mx: 1, mb: 1, width: 50, height: 50}} onClick={handleDelete}>
            <DeleteIcon />
        </Button>
    );
}