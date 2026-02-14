import express from "express";
const router = express.Router();
import { addTask, deleteTask, getAllTask, updateTask } from "../controllers/taskController.js";

router.post('/add',addTask);
router.delete('/delete/:taskId',deleteTask);
router.get('/get',getAllTask);
router.put('/update/:taskId',updateTask);

export default router;