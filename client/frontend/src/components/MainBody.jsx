import { Box, Typography } from "@mui/material";
import TaskGrid from "./TaskGrid";
import { useState } from "react";

function MainBody() {
    const [count, setCount] = useState(0);

    return (
        <Box sx={{mt: 8, px: 2}}>
            <Typography variant="h3" sx={{fontWeight:'bold',mb:2}}>
                All Caught🥳
            </Typography>
            <Typography variant="body1" sx={{color: 'text.secondary', mb: 4}}>
                Manage your daily goals and track your progress efficiently. <Typography variant="h5"> Total tasks :- {count}</Typography>
            </Typography>
            <TaskGrid onCount={setCount} />
        </Box>
    );
}

export default MainBody;