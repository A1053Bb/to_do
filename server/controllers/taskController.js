import Tasks from '../models/Tasks.js';

export const addTask = async (req,res)=> {
    try {
        const newTask = new Tasks({
            title: req.body.title,
            body: req.body.body,
        });
        const restask = await newTask.save();
        res.status(201).json(restask);
    } catch (error) {
        res.status(400).json({message: "Error saving task!"});
    }
}

export const deleteTask = async (req,res) => {
    try {
        const deleteTask = await Tasks.findByIdAndDelete(req.params.taskId);
        if (!deleteTask){
            res.status(404).json({message: "Task not found", id: req.params.taskId});
        }
        else {
            res.status(202).json(deleteTask);
        }
    } catch (error) {
        res.status(500).json({message: error.message});
    }
    
}

export const getAllTask = async (req,res) => {
    try {
        const tasks = await Tasks.find({});
        res.status(203).json({tasks, message: "All Tasks Retrieved!"});
    } catch (error) {
        res.status(501).json({error: "Error occured", message: error.message});
    }
}

export const updateTask = async (req,res) => {
    try {
        const uTask = await Tasks.findByIdAndUpdate(req.params.taskId,
            {
                title: req.body.title,
                body: req.body.body,
                completed: req.body.completed
            },
            {
                upsert: true,
                new: true
            }
         );

        res.status(200).json({...uTask._doc, ...{updated: "done"}});
    } catch (error) {
        res.status(501).json({error: "Error while updating", message: error.message});
    }
}