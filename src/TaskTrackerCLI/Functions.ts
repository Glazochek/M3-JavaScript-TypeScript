import { writeFileSync, readFileSync } from "node:fs";

export function convertStringDate(dateStr: string): Date | null {
    // Allow YYYY-MM-DD, YYYY/MM/DD, or YYYY.MM.DD
    const regex = /^\d{4}[-/.]\d{2}[-/.]\d{2}$/;
    if (!regex.test(dateStr)) return null;

    const normalized = dateStr.replace(/[/.]/g, "-");

    const [year, month, day] = normalized.split("-").map(Number);
    const date = new Date(normalized);

    if (
      isNaN(date.getTime()) ||
      date.getUTCFullYear() !== year ||
      date.getUTCMonth() + 1 !== month ||
      date.getUTCDate() !== day
    ) {
  return null;
    }

    return date;
  }

export function dateIsExpired(date: Date): boolean {
    let date_now = new Date()
    return date.getTime() < date_now.getTime()
}


export function createTask(input: Partial<TaskDataType>): TaskDataType {
    return {
      name: input.name || "",
      deadline: input.deadline || "",
      priority: input.priority ?? 0,
      tag: input.tag || "",
    };
  }

export function writeTasks(tasks: Partial<TaskDataType>[]): void {
  const header = ["name", "deadline", "priority", "tag"];
  const csvContent = [
      header.join(","), // header row
      ...tasks.map(task =>
        [
          task.name || "",
          task.deadline || "",
          task.priority ?? 0,
          task.tag || ""
        ].join(",")
      )
    ].join("\n");
  writeFileSync("tasks.csv", csvContent);
}

export function readTasks(): Partial<TaskDataType>[] {
    const csvData = readFileSync("tasks.csv", "utf8");
    const rows = csvData.trim().split("\n");
    const [header, ...dataRows] = rows;

    const tasks: Partial<TaskDataType>[] = dataRows.map(row => {
        const [name, deadline, priority, tag] = row.split(",");
        return {
          name: name,
          deadline: deadline || "unlimited time",
          priority: Number(priority),
          tag: tag,
        };
      });
    return tasks.sort((a, b) => (b.priority ?? 0) - (a.priority ?? 0));
}

export function filterTasks(
    data: Partial<TaskDataType>[],
    name: string | null = null,
    deadline: string | null = null,
    priority: number | null = null,
    tag: string | null = null,
    reverse: boolean | null = null,
  ): Partial<TaskDataType>[] {
    const rtn_array: Partial<TaskDataType>[] = [];

    for (let i = 0; i < data.length; i++) {
      const task = data[i];

      if (reverse) {
          if ((name === null || task.name !== name) &&
              (deadline === null || task.deadline !== deadline) &&
              (priority === null || Number(task.priority) !== Number(priority)) &&
              (tag === null || task.tag !== tag)) {
              rtn_array.push(task);
            }
      } else {
          if ((name === null || task.name === name) &&
            (deadline === null || task.deadline === deadline) &&
            (priority === null || Number(task.priority) === Number(priority)) &&
            (tag === null || task.tag === tag)) {
            rtn_array.push(task);
          }
      }
    }

    return rtn_array;
  }