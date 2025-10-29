import { writeFileSync, readFileSync } from "node:fs";
import { readTasks, filterTasks, createTask, convertStringDate, dateIsExpired, writeTasks } from "./Functions.ts";

const current_tasks: Partial<TaskDataType>[] = readTasks();

const args = process.argv.slice(2);
// console.log(args);

const command = args[0]
switch (command) {
    case "ls":
        let tasks_ls = [...current_tasks]
        for (let i = 1; i < args.length; i++) {
            switch (args[i]) {
                case '--name':
                    tasks_ls = filterTasks(tasks_ls, args[i+1], null, null, null, false)
                    break;
                case '--dl':
                    tasks_ls = filterTasks(tasks_ls, null, args[i+1], null, null, false)
                    break;
                case '--p':
                    tasks_ls = filterTasks(tasks_ls, null, null, args[i+1], null, false)
                    break;
                case '--tag':
                    tasks_ls = filterTasks(tasks_ls, null, null, null, args[i+1], false)
                    break;
            }
        }
        for (let i = 0; i < tasks_ls.length; i++)  {
            let rtn_array = ['('+tasks_ls[i].priority+')', tasks_ls[i].name, tasks_ls[i].tag, "/", tasks_ls[i].deadline]
            console.log(i+1, rtn_array.filter(item => item !== '').join(' '));
        }
        break;

    case "add":
        const task_data = createTask({ name: args[1] });
        for (let i = 1; i < args.length; i++) {
            switch (args[i]) {
                case '--dl':
                    let input_date = convertStringDate(args[i+1]);
                    if (input_date){
                        if (!dateIsExpired(input_date)) {
                            task_data.deadline = args[i+1].replace(/[/.]/g, "-");
                        } else {
                            throw new Error(`❌ Faild to add task: Date is expired`);                        }
                    } else {
                        throw new Error(`❌ Invalid date value: "${args[i+1]}". Excepted foram is: YYYY-MM-DD`);
                    }
                    break;
                case '--tag':
                    task_data.tag = args[i+1];
                    break;
                case '--p':
                    task_data.priority = args[i+1];
                    break;
            }
        }

        if (!task_data.name) {
            console.log("Task should have name")
            break;
        }

        for (let i = 0; current_tasks.length > i; i++) {
            if (current_tasks[i].name === task_data.name) {
                throw new Error(`❌ Invalid name for task "${task_data.name}". It's already exists.`);
            }
        }

        writeTasks([...current_tasks, task_data])

        console.log("Task added.");
        break;

    case "rm":
        let filters = [null, null, null, null]
        for (let i = 1; i < args.length; i++) {
            switch (args[i]) {
                case '--name':
                    filters[0] = args[i+1]
                    break;
                case '--dl':
                    filters[1] = args[i+1]
                    break;
                case '--p':
                    filters[2] = args[i+1]
                    break;
                case '--tag':
                    filters[3] = args[i+1]
                    break;
            }
        }
        let tasks_to_write = filterTasks(current_tasks, ...filters, true);
        writeTasks(tasks_to_write);
        break;
    default:
        console.log("Unknown command");

}

console.log();