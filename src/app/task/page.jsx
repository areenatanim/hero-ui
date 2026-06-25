import { getTask } from "@/lib/task";
import TaskCard from "../components/TaskCard";
import { WithForm } from "../components/Form/Form";

const TaskPage = async () => {
    const task = await getTask();
    return (
        <div>
            <h1 className="font-bold text-center">
                task :{task.length}
            </h1>
            <WithForm></WithForm>

            <div className="grid grid-cols-3 gap-4">
                {
                    task.map((work, ind) => <TaskCard key={ind} work={work}></TaskCard>)
                }
            </div>

        </div>
    );
};

export default TaskPage;