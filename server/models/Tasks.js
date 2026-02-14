import mongoose, { model } from "mongoose";

const TasksSchema = new mongoose.Schema({
    title : {
        type: String,
        required: true,
        trim: true
    },
    body : {
        type: String,
    },
    completed: {
        type: Boolean,
        default: false
    }    
}, {
    timestamps: true
});

const Tasks = model('Tasks', TasksSchema);
export default Tasks;